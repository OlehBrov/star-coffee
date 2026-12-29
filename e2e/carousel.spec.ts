import type { Locator, Page } from "@playwright/test";
import { insertProducts, numbered } from "./catalog-records";
import { expect, test } from "./shared-database";

const list = (page: Page) => page.getByRole("list", { name: "Products" });
const firstCard = (page: Page) => list(page).getByRole("listitem").first();
const lastCard = (page: Page) => list(page).getByRole("listitem").last();
const previous = (page: Page) => page.getByRole("button", { name: "Previous Products" });
const next = (page: Page) => page.getByRole("button", { name: "Next Products" });

/** На скільки карток список відсунуто від початку й від кінця; дробове, доки він рухається. */
const position = (page: Page) =>
  list(page).evaluate((element) => {
    const [first, second] = element.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    return {
      fromStart: element.scrollLeft / step,
      fromEnd: (element.scrollWidth - element.clientWidth - element.scrollLeft) / step,
    };
  });

/** Чекає, поки плавна прокрутка й прилипання до картки точно завершаться. */
const settle = (page: Page) => page.waitForTimeout(1_500);

/** Натискає Enter на кнопці у фокусі, доки вона не стане недоступною. */
async function pressEnterToTheEdge(page: Page, button: Locator) {
  const products = await list(page).getByRole("listitem").count();
  for (let press = 0; press < products; press += 1) {
    if ((await button.getAttribute("aria-disabled")) === "true") return;
    const before = (await position(page)).fromStart;
    await page.keyboard.press("Enter");
    await expect.poll(async () => (await position(page)).fromStart).not.toBe(before);
    await page.waitForTimeout(700); // Плавна прокрутка має завершитися.
  }
}

/** Натискає кнопку в ту саму мить, коли список доїхав до краю, а його рух ще не вважається завершеним. */
async function pressOnReaching(edge: "start" | "end", page: Page, button: Locator) {
  const products = await list(page).elementHandle();
  await button.evaluate(
    async (element: HTMLElement, { products, edge }) => {
      const left = () =>
        edge === "start"
          ? products!.scrollLeft
          : products!.scrollWidth - products!.clientWidth - products!.scrollLeft;
      while (left() > 1) await new Promise(requestAnimationFrame);
      element.click();
    },
    { products, edge },
  );
}

/** Веде пальцем уздовж першої видимої картки; палець лишається на екрані до виклику lift. */
async function drag(page: Page, { from, by }: { from: number; by: number }) {
  const box = await list(page).boundingBox();
  if (!box) throw new Error("Список не має розмірів");
  const y = box.y + 60;
  const session = await page.context().newCDPSession(page);
  const touch = (type: "touchStart" | "touchMove" | "touchEnd", touchPoints: object[]) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints } as never);
  await touch("touchStart", [{ x: box.x + from, y }]);
  for (let step = 1; step <= 20; step += 1) {
    await touch("touchMove", [{ x: box.x + from + (by * step) / 20, y }]);
  }
  return { lift: () => touch("touchEnd", []) };
}

test("Guest gets no paging when every Product fits", async ({ page, startApp, startDatabase }) => {
  const database = await startDatabase();
  // На 1512 px видно рівно три картки.
  await insertProducts(database, numbered("Product", 3));
  await page.setViewportSize({ width: 1100, height: 982 });
  await page.goto(await startApp(database.url));
  await expect(next(page)).toBeVisible();

  await page.setViewportSize({ width: 1512, height: 982 });
  await list(page).scrollIntoViewIfNeeded();

  await expect(firstCard(page)).toBeInViewport({ ratio: 0.99 });
  await expect(lastCard(page)).toBeInViewport({ ratio: 0.99 });
  await expect(next(page)).toBeHidden();
  await expect(previous(page)).toBeHidden();
});

test.describe("more Products than fit", () => {
  // Разом із Product сайту їх щонайменше сім: на desktop видно три, тож є куди гортати чотири рази.
  test.beforeEach(({ sharedDatabase }) => insertProducts(sharedDatabase, numbered("Product", 7)));

  test("Guest pages to the last Product and back from the keyboard", async ({ page }) => {
    test.slow(); // Тривалість залежить від того, скільки Product має сайт.
    await page.goto("/");
    await list(page).scrollIntoViewIfNeeded();
    await expect(firstCard(page)).toBeInViewport({ ratio: 0.99 });
    await expect(previous(page)).toBeDisabled();
    await expect(next(page)).toBeEnabled();

    await previous(page).focus();
    await page.keyboard.press("Tab");
    await expect(next(page)).toBeFocused();
    await expect(next(page)).toHaveCSS("outline-style", "solid");
    await pressEnterToTheEdge(page, next(page));

    await expect(lastCard(page)).toBeInViewport({ ratio: 0.99 });
    await expect(firstCard(page)).not.toBeInViewport();
    await expect(next(page)).toBeDisabled();
    await expect(next(page)).toBeFocused();

    // Карусель не зациклюється.
    const end = await position(page);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(700);
    expect(await position(page)).toEqual(end);

    await page.keyboard.press("Shift+Tab");
    await expect(previous(page)).toBeFocused();
    await expect(previous(page)).toHaveCSS("outline-style", "solid");
    await pressEnterToTheEdge(page, previous(page));

    await expect(firstCard(page)).toBeInViewport({ ratio: 0.99 });
    await expect(previous(page)).toBeDisabled();
    await expect(previous(page)).toBeFocused();
    await expect(next(page)).toBeEnabled();
  });

  test("Guest pages one Product per press even when pressing quickly", async ({ page }) => {
    await page.goto("/");
    await expect(next(page)).toBeEnabled();

    await next(page).focus();
    for (let press = 0; press < 4; press += 1) {
      await page.keyboard.press("Enter");
      await page.waitForTimeout(80);
    }
    await settle(page);
    expect((await position(page)).fromStart).toBeCloseTo(4, 1);

    await previous(page).focus();
    for (let press = 0; press < 2; press += 1) {
      await page.keyboard.press("Enter");
      await page.waitForTimeout(80);
    }
    await settle(page);
    expect((await position(page)).fromStart).toBeCloseTo(2, 1);
  });

  test("Guest pages on from where the wheel left the list", async ({ page }) => {
    await page.goto("/");
    await expect(next(page)).toBeEnabled();
    await next(page).click();
    await next(page).click();
    await expect.poll(async () => (await position(page)).fromStart).toBeGreaterThan(0.5);

    await list(page).hover();
    await page.mouse.wheel(-10_000, 0);
    await pressOnReaching("start", page, next(page));

    await settle(page);
    expect((await position(page)).fromStart).toBeCloseTo(1, 1);
  });

  test("Guest pages on from where a swipe left the list", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "Свайп є лише на сенсорному екрані");
    await page.goto("/");
    await expect(next(page)).toBeEnabled();
    await next(page).click();
    await expect.poll(async () => (await position(page)).fromStart).toBeGreaterThan(0.5);

    // Палець проходить більше за ширину картки, тож список повертається на початок.
    const finger = await drag(page, { from: 30, by: 380 });
    await pressOnReaching("start", page, next(page));
    await finger.lift();

    await settle(page);
    expect((await position(page)).fromStart).toBeCloseTo(1, 1);
  });

  test("Guest pages on from the card that got the keyboard focus", async ({ page }) => {
    await page.goto("/");
    await expect(next(page)).toBeEnabled();
    await next(page).click();

    // Фокус переходить на останню картку, і список їде до неї.
    await previous(page).focus();
    await page.keyboard.press("Shift+Tab");
    await pressOnReaching("end", page, previous(page));

    await settle(page);
    // На мобільному останній крок коротший за повну картку.
    expect(Math.round((await position(page)).fromEnd)).toBe(1);
  });

  test("Guest reaches the last Product by tabbing through the cards", async ({ page }) => {
    // Фокус ставить кнопку посередині екрана, і верх картки не вміщується на звичайній висоті.
    // Тут важлива лише горизонтальна прокрутка списку, тож екран вищий.
    await page.setViewportSize({ width: page.viewportSize()!.width, height: 1400 });
    await page.goto("/");
    const buttons = list(page).getByRole("button", { name: "Buy Product" });
    await buttons.first().focus();

    for (let index = 1; index < (await buttons.count()); index += 1) {
      await page.keyboard.press("Tab");
      await expect(buttons.nth(index)).toBeFocused();
      // Кнопка у фокусі не лишається за краєм списку.
      await expect(buttons.nth(index)).toBeInViewport({ ratio: 0.99 });
    }
    await expect(lastCard(page)).toBeInViewport({ ratio: 0.99 });
  });

  test("Guest swipes Products on a phone", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "Свайп є лише на сенсорному екрані");
    await page.goto("/");
    await list(page).scrollIntoViewIfNeeded();
    await expect(next(page)).toBeEnabled();

    const finger = await drag(page, { from: 270, by: -150 });
    await finger.lift();

    await expect(list(page).getByRole("listitem").nth(1)).toBeInViewport({ ratio: 0.99 });
    await expect(previous(page)).toBeEnabled();
  });

  for (const { reducedMotion, instant } of [
    { reducedMotion: "reduce", instant: true },
    { reducedMotion: "no-preference", instant: false },
  ] as const) {
    test(`Guest with motion preference "${reducedMotion}" pages ${instant ? "instantly" : "smoothly"}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto("/");
      await expect(next(page)).toBeEnabled();

      await next(page).evaluate((button: HTMLElement) => button.click());

      // Одразу після натискання плавна прокрутка ще не дійшла до другої картки, а миттєва вже там.
      const { fromStart } = await position(page);
      if (instant) expect(fromStart).toBeCloseTo(1, 1);
      else expect(fromStart).toBeLessThan(0.95);
      await expect.poll(async () => (await position(page)).fromStart).toBeCloseTo(1, 1);
    });
  }
});
