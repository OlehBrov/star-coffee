import { expect, test } from "@playwright/test";
import { Client } from "pg";

// База спільна із сайтом: тести додають записи з id «test-…» і видаляють лише їх.
let db: Client;

async function removeTestRecords() {
  await db.query(`DELETE FROM "Product" WHERE id LIKE 'test-%'`);
  await db.query(`DELETE FROM "Event" WHERE id LIKE 'test-%'`);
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
    VALUES ('test-a', 'Test Latte', 'Milky', 450, 300, '/latte.jpg', 'Latte', 1002),
           ('test-b', 'Test Espresso', 'Strong', 300, 40, '/espresso.jpg', 'Espresso', 1001)`);
  await db.query(`
    INSERT INTO "Event" (id, name, description, "imagePath", "imageAlt", "displayOrder")
    VALUES ('test-a', 'Test Tasting', 'Try it', '/tasting.jpg', 'Tasting', 1002),
           ('test-b', 'Test Latte Art', 'Draw it', '/art.jpg', 'Latte art', 1001)`);
});

test.afterEach(removeTestRecords);

test("Guest sees Products and Events from the database in display order", async ({ page }) => {
  await page.goto("/");

  const testRecords = { hasText: /^Test / };
  await expect(
    page.getByRole("list", { name: "Products" }).getByRole("listitem").filter(testRecords),
  ).toHaveText(["Test Espresso", "Test Latte"]);
  await expect(
    page.getByRole("list", { name: "Events" }).getByRole("listitem").filter(testRecords),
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
