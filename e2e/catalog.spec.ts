import { expect, test } from "@playwright/test";
import { Client } from "pg";
import { getTestDatabaseUrl } from "./test-database";

let db: Client;

test.beforeAll(async () => {
  db = new Client({ connectionString: getTestDatabaseUrl() });
  await db.connect();
});

test.afterAll(async () => {
  await db.end();
});

test.beforeEach(async () => {
  await db.query('TRUNCATE "Product", "Event"');
  await db.query(`
    INSERT INTO "Product" (id, name, description, price, "volumeMl", "imagePath", "imageAlt", "displayOrder")
    VALUES ('p2', 'Test Latte', 'Milky', 450, 300, '/latte.jpg', 'Latte', 2),
           ('p1', 'Test Espresso', 'Strong', 300, 40, '/espresso.jpg', 'Espresso', 1)`);
  await db.query(`
    INSERT INTO "Event" (id, name, description, "imagePath", "imageAlt", "displayOrder")
    VALUES ('e2', 'Test Tasting', 'Try it', '/tasting.jpg', 'Tasting', 2),
           ('e1', 'Test Latte Art', 'Draw it', '/art.jpg', 'Latte art', 1)`);
});

test("Guest sees Products and Events from the database in display order", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("list", { name: "Products" }).getByRole("listitem")).toHaveText([
    "Test Espresso",
    "Test Latte",
  ]);
  await expect(page.getByRole("list", { name: "Events" }).getByRole("listitem")).toHaveText([
    "Test Latte Art",
    "Test Tasting",
  ]);
});

test("Guest sees a Product and Event change after a page refresh", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Test Espresso")).toBeVisible();

  await db.query(`UPDATE "Product" SET name = 'Test Ristretto' WHERE id = 'p1'`);
  await db.query(`UPDATE "Event" SET name = 'Test Cupping' WHERE id = 'e1'`);
  await page.reload();

  await expect(page.getByText("Test Ristretto")).toBeVisible();
  await expect(page.getByText("Test Cupping")).toBeVisible();
  await expect(page.getByText("Test Espresso")).toHaveCount(0);
});
