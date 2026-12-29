import type { Page } from "@playwright/test";
import { insertEvents, insertProducts } from "./catalog-records";
import { expect, test } from "./shared-database";
import { expectDoesNothing } from "./unavailable-button";

function productCard(page: Page, name: string) {
  return page
    .getByRole("list", { name: "Products" })
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name, exact: true }) });
}

test.beforeEach(async ({ sharedDatabase }) => {
  await insertProducts(sharedDatabase, [
    { id: "a", name: "Test Latte", displayOrder: 1002 },
    {
      id: "b",
      name: "Test Espresso",
      description: "Strong",
      price: 305,
      volumeMl: 40,
      imagePath: "/images/products/cup-white.webp",
      imageAlt: "Espresso in a white cup",
      displayOrder: 1001,
    },
  ]);
  await insertEvents(sharedDatabase, [
    { id: "a", name: "Test Tasting", displayOrder: 1002 },
    { id: "b", name: "Test Latte Art", displayOrder: 1001 },
  ]);
});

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

test("Guest sees a Product and Event change after a page refresh", async ({
  page,
  sharedDatabase,
}) => {
  await page.goto("/");
  await expect(page.getByText("Test Espresso")).toBeVisible();

  await sharedDatabase.query(`UPDATE "Product" SET name = 'Test Ristretto' WHERE id = 'test-b'`);
  await sharedDatabase.query(`UPDATE "Event" SET name = 'Test Cupping' WHERE id = 'test-b'`);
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

  // Попередній елемент у порядку Tab: кнопка сусідньої картки.
  await productCard(page, "Test Latte").getByRole("button", { name: "Buy Product" }).focus();
  await page.keyboard.press("Shift+Tab");
  await expectDoesNothing(buy);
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
