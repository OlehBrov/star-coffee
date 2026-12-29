import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./local-app";

/** Відкриває сторінку й чекає, поки Products і Events довантажаться. */
async function openPage(page: Page, address = "/") {
  await page.goto(address);
  await expect(page.getByRole("region", { name: "Our Contacts" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(0);
}

/** Порушення рівнів serious і critical, без винятків для правил чи елементів. */
async function seriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations
    .filter(({ impact }) => impact === "serious" || impact === "critical")
    .map(({ id, nodes }) => ({ id, elements: nodes.map(({ html }) => html) }));
}

test("Guest finds every section in order under logical headings and landmarks", async ({ page }) => {
  await openPage(page);

  await expect(page.getByRole("banner")).toHaveCount(1);
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("New Cafe by Star Coffee");
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Advantages",
    "We make delicious",
    "Our New Products",
    "Our New Events",
    "Our Contacts",
  ]);

  // Порядок на екрані, а не лише в розмітці: шапка, секції, footer.
  const tops: number[] = [];
  for (const part of [
    page.getByRole("banner"),
    ...[
      "New Cafe by Star Coffee",
      "Advantages",
      "We make delicious",
      "Our New Products",
      "Our New Events",
      "Our Contacts",
    ].map((name) => page.getByRole("main").getByRole("region", { name, exact: true })),
    page.getByRole("contentinfo"),
  ]) {
    tops.push((await part.boundingBox())!.y);
  }
  expect(tops).toEqual([...tops].sort((a, b) => a - b));

  // Рівні заголовків не перестрибують.
  const levels = await page
    .getByRole("heading")
    .evaluateAll((headings) => headings.map(({ tagName }) => Number(tagName.slice(1))));
  expect(levels[0]).toBe(1);
  for (let index = 1; index < levels.length; index += 1) {
    expect(levels[index] - levels[index - 1]).toBeLessThanOrEqual(1);
  }
});

test("Guest never scrolls the page sideways between 360 and 1512 px", async ({ page }) => {
  await openPage(page);

  for (const width of [360, 375, 390, 428, 480, 600, 640, 768, 900, 1023, 1024, 1100, 1279, 1280, 1366, 1512]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth), {
        message: `Ширина сторінки на екрані ${width} px`,
      })
      .toBe(width);
  }
});

test("Guest never meets the Starbucks name", async ({ page }) => {
  await openPage(page);

  await expect(page).toHaveTitle("Star Coffee");
  // Розмітка охоплює також описи зображень, назви кнопок і адреси файлів.
  expect(await page.content()).not.toMatch(/starbucks/i);
});

test("Guest walks the whole page from the keyboard with a visible focus", async ({ page }) => {
  await openPage(page);

  const mobile = test.info().project.name === "mobile";
  const products = await page.getByRole("button", { name: "Buy Product" }).count();
  const events = await page
    .getByRole("region", { name: "Our New Events" })
    .getByRole("button", { name: "More" })
    .count();
  expect(products).toBeGreaterThan(0);
  expect(events).toBeGreaterThan(0);

  const stops = [
    ...(mobile ? ["Menu"] : ["Home", "Select", "Shop"]),
    "Select a coffee",
    "More",
    "Cooking Process",
    ...Array<string>(products).fill("Buy Product"),
    "Previous Products",
    "Next Products",
    ...Array<string>(events).fill("More"),
    "+1-202-555-0100",
    "Back to top",
    "Home",
    "Advantages",
    "We make",
    "Products",
    "Events",
    "Contacts",
    "+1-202-555-0100",
  ];

  for (const [index, name] of stops.entries()) {
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    const stop = `Зупинка ${index + 1}: ${name}`;
    await expect(focused, stop).toHaveAccessibleName(name);
    await expect(focused, stop).toHaveCSS("outline-style", "solid");
    // Рамка фокуса вміщується на екрані повністю, а не лише сам елемент.
    await expect
      .poll(
        () =>
          focused.evaluate((element) => {
            const { left, top, right, bottom } = element.getBoundingClientRect();
            const { outlineWidth, outlineOffset } = getComputedStyle(element);
            const frame = parseFloat(outlineWidth) + parseFloat(outlineOffset);
            return Math.min(
              left - frame,
              top - frame,
              document.documentElement.clientWidth - right - frame,
              document.documentElement.clientHeight - bottom - frame,
            );
          }),
        { message: `${stop}: відстань рамки фокуса до краю екрана` },
      )
      .toBeGreaterThanOrEqual(0);
  }
});

test.describe("accessibility", () => {
  test("Guest meets no serious accessibility violations", async ({ page }) => {
    await openPage(page);

    expect(await seriousViolations(page)).toEqual([]);
  });

  test("Guest meets no serious violations in the open mobile menu", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "На desktop меню немає");
    await openPage(page);
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();

    expect(await seriousViolations(page)).toEqual([]);
  });

  test("Guest meets no serious violations when the catalogue is empty", async ({
    page,
    startApp,
    startDatabase,
  }) => {
    await openPage(page, await startApp((await startDatabase()).url));
    await expect(page.getByText("There are no products yet.")).toBeVisible();

    expect(await seriousViolations(page)).toEqual([]);
  });

  test("Guest meets no serious violations when the catalogue is unavailable", async ({
    page,
    startApp,
    unavailableDatabaseUrl,
  }) => {
    await openPage(page, await startApp(unavailableDatabaseUrl));
    await expect(page.getByText("We couldn't load our products.")).toBeVisible();

    expect(await seriousViolations(page)).toEqual([]);
  });
});
