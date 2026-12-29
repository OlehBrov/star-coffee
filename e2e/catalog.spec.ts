import { expect, test, type Page } from "@playwright/test";
import { Client } from "pg";

// База спільна із сайтом: тести додають записи з id «test-…» і видаляють лише їх.
let db: Client;

async function removeTestRecords() {
  await db.query(`DELETE FROM "Product" WHERE id LIKE 'test-%'`);
  await db.query(`DELETE FROM "Event" WHERE id LIKE 'test-%'`);
}

function productCard(page: Page, name: string) {
  return page
    .getByRole("list", { name: "Products" })
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name, exact: true }) });
}

test.beforeAll(async () => {
  db = new Client({ connectionString: process.env.DATABASE_URL_UNPOOLED });
  await db.connect();
});

test.afterAll(async () => {
  await db.end();
});

test.beforeEach(async () => {
  // Прибирає залишки, якщо попередній запуск перервали.
  await removeTestRecords();
  await db.query(`
    INSERT INTO "Product" (id, name, description, price, "volumeMl", "imagePath", "imageAlt", "displayOrder")
    VALUES ('test-a', 'Test Latte', 'Milky', 450, 300, '/images/products/cup-kraft.webp', 'Latte in a kraft cup', 1002),
           ('test-b', 'Test Espresso', 'Strong', 305, 40, '/images/products/cup-white.webp', 'Espresso in a white cup', 1001)`);
  await db.query(`
    INSERT INTO "Event" (id, name, description, "imagePath", "imageAlt", "displayOrder")
    VALUES ('test-a', 'Test Tasting', 'Try it', '/images/events/kitchen-tour.jpg', 'Tasting', 1002),
           ('test-b', 'Test Latte Art', 'Draw it', '/images/events/two-coffee.jpg', 'Latte art', 1001)`);
});

test.afterEach(removeTestRecords);

test("Guest sees Products and Events from the database in display order", async ({ page }) => {
  await page.goto("/");

  const testRecords = { hasText: /^Test / };
  await expect(
    page.getByRole("list", { name: "Products" }).getByRole("heading").filter(testRecords),
  ).toHaveText(["Test Espresso", "Test Latte"]);
  await expect(
    page.getByRole("list", { name: "Events" }).getByRole("heading").filter(testRecords),
  ).toHaveText(["Test Latte Art", "Test Tasting"]);
});

test("Guest sees a Product and Event change after a page refresh", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Test Espresso")).toBeVisible();

  await db.query(`UPDATE "Product" SET name = 'Test Ristretto' WHERE id = 'test-b'`);
  await db.query(`UPDATE "Event" SET name = 'Test Cupping' WHERE id = 'test-b'`);
  await page.reload();

  await expect(page.getByText("Test Ristretto")).toBeVisible();
  await expect(page.getByText("Test Cupping")).toBeVisible();
  await expect(page.getByText("Test Espresso")).toHaveCount(0);
});

test("Guest compares Products by image, name, description, price and volume", async ({ page }) => {
  await page.goto("/");

  const card = productCard(page, "Test Espresso");
  await expect(card.getByText("Strong", { exact: true })).toBeVisible();
  await expect(card.getByText("$3.05", { exact: true })).toBeVisible();
  await expect(card.getByText("40 ml", { exact: true })).toBeVisible();

  const image = card.getByRole("img", { name: "Espresso in a white cup" });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBeGreaterThan(0);
});

test("Guest finds Buy Product unavailable but reachable from the keyboard", async ({ page }) => {
  await page.goto("/");

  const card = productCard(page, "Test Espresso");
  const buy = card.getByRole("button", { name: "Buy Product" });
  await expect(card.getByText("Coming soon")).toBeVisible();
  await expect(buy).toHaveAccessibleDescription("Coming soon");
  await expect(buy).toHaveAttribute("aria-disabled", "true");

  // Попередній елемент у порядку Tab: кнопка сусідньої картки.
  await productCard(page, "Test Latte").getByRole("button", { name: "Buy Product" }).focus();
  await page.keyboard.press("Shift+Tab");
  await expect(buy).toBeFocused();

  // Каталог довантажується окремо й міг би змінити текст сторінки під час перевірки.
  await expect(page.getByRole("status")).toHaveCount(0);
  const before = await page.locator("body").innerText();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  await expect(page).toHaveURL("/");
  expect(await page.locator("body").innerText()).toBe(before);
});

test("Guest scrolls Products without the page scrolling sideways", async ({ page }) => {
  await page.goto("/");

  await productCard(page, "Test Latte").scrollIntoViewIfNeeded();
  await expect(productCard(page, "Test Latte")).toBeInViewport({ ratio: 0.9 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize()?.width,
  );
  expect(await page.evaluate(() => window.scrollX)).toBe(0);
});
