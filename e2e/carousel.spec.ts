import { expect, test, type Locator, type Page } from "@playwright/test";

// Порядок карток не залежить від вмісту бази: тести порівнюють лише першу й останню.
const list = (page: Page) => page.getByRole("list", { name: "Products" });
const firstCard = (page: Page) => list(page).getByRole("listitem").first();
const lastCard = (page: Page) => list(page).getByRole("listitem").last();
const previous = (page: Page) => page.getByRole("button", { name: "Previous Products" });
const next = (page: Page) => page.getByRole("button", { name: "Next Products" });

const scrollLeft = (page: Page) => list(page).evaluate((element) => element.scrollLeft);

/** Натискає Enter на кнопці у фокусі, доки вона не стане недоступною. */
async function pressEnterToTheEdge(page: Page, button: Locator) {
  const products = await list(page).getByRole("listitem").count();
  for (let press = 0; press < products; press += 1) {
    if ((await button.getAttribute("aria-disabled")) === "true") return;
    const before = await scrollLeft(page);
    await page.keyboard.press("Enter");
    await expect.poll(() => scrollLeft(page)).not.toBe(before);
    await page.waitForTimeout(700); // Плавна прокрутка має завершитися.
  }
}

test("Guest pages to the last Product and back from the keyboard", async ({ page }) => {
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
  const end = await scrollLeft(page);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(700);
  expect(await scrollLeft(page)).toBe(end);

  await page.keyboard.press("Shift+Tab");
  await expect(previous(page)).toBeFocused();
  await expect(previous(page)).toHaveCSS("outline-style", "solid");
  await pressEnterToTheEdge(page, previous(page));

  await expect(firstCard(page)).toBeInViewport({ ratio: 0.99 });
  await expect(previous(page)).toBeDisabled();
  await expect(previous(page)).toBeFocused();
  await expect(next(page)).toBeEnabled();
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

  const box = await firstCard(page).boundingBox();
  if (!box) throw new Error("Картка не має розмірів");
  const y = box.y + 60;
  const from = box.x + box.width - 10;
  const session = await page.context().newCDPSession(page);
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: from, y }] });
  for (let moved = 15; moved <= 150; moved += 15) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: from - moved, y }],
    });
  }
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });

  await expect(list(page).getByRole("listitem").nth(1)).toBeInViewport({ ratio: 0.99 });
  await expect(previous(page)).toBeEnabled();
});

test("Guest gets no paging when every Product fits", async ({ page }) => {
  await page.goto("/");
  await expect(next(page)).toBeVisible();

  // Каталог спільний із сайтом, тож замість видалення Product даємо їм досить місця.
  await page.addStyleTag({ content: "#products, #products ul { max-width: none; }" });
  await page.setViewportSize({ width: 5000, height: 982 });
  await list(page).scrollIntoViewIfNeeded();

  await expect(lastCard(page)).toBeInViewport({ ratio: 0.99 });
  await expect(firstCard(page)).toBeInViewport({ ratio: 0.99 });
  await expect(next(page)).toBeHidden();
  await expect(previous(page)).toBeHidden();

  await page.setViewportSize({ width: 1100, height: 982 });
  await expect(next(page)).toBeVisible();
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
    const offsetNow = () =>
      list(page).evaluate((element) => {
        const [first, second] = element.children;
        const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
        return Math.round(element.scrollLeft - step);
      });
    if (instant) expect(Math.abs(await offsetNow())).toBeLessThanOrEqual(1);
    else expect(await offsetNow()).toBeLessThan(-1);
    await expect.poll(async () => Math.abs(await offsetNow())).toBeLessThanOrEqual(1);
  });
}
