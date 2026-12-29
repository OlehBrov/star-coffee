import type { Page } from "@playwright/test";
import { expect, test } from "./local-app";

const products = (page: Page) => page.getByRole("region", { name: "Our New Products" });
const events = (page: Page) => page.getByRole("region", { name: "Our New Events" });

const insertProduct = `
  INSERT INTO "Product" (id, name, description, price, "volumeMl", "imagePath", "imageAlt", "displayOrder")
  VALUES ('local-a', 'Local Latte', 'Milky', 450, 300, '/images/products/cup-kraft.webp', 'Latte in a kraft cup', 1)`;
const insertEvent = `
  INSERT INTO "Event" (id, name, description, "imagePath", "imageAlt", "displayOrder")
  VALUES ('local-a', 'Local Tasting', 'Try it', '/images/events/kitchen-tour.jpg', 'Espresso', 1)`;

/** Статичні секції на місці й працюють незалежно від каталогу. */
async function expectWorkingStaticSections(page: Page) {
  await expect(page.getByRole("heading", { name: "New Cafe by Star Coffee" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "We make delicious" })).toBeVisible();
  await page.getByRole("link", { name: "Select a coffee" }).click();
  await expect(products(page).getByRole("heading", { name: "Our New Products" })).toBeInViewport();
}

test("Guest uses the rest of the page when the catalogue is unavailable", async ({
  page,
  startApp,
  unavailableDatabaseUrl,
}) => {
  const response = await page.goto(await startApp(unavailableDatabaseUrl));

  expect(response?.status()).toBe(200);
  await expect(products(page).getByRole("alert")).toHaveText(
    "We couldn't load our products. Please try again later.",
  );
  await expect(events(page).getByRole("alert")).toHaveText(
    "We couldn't load our events. Please try again later.",
  );
  await expectWorkingStaticSections(page);

  // Технічних деталей немає ні на сторінці, ні в даних, які вона отримала.
  const html = await (await page.request.get(page.url())).text();
  expect(html).not.toMatch(/prisma|ECONNREFUSED|127\.0\.0\.1|DATABASE_URL|postgres/i);
});

test("Guest uses the page while a slow catalogue is still loading", async ({
  page,
  startApp,
  startDatabase,
  startSlowDatabase,
}) => {
  const database = await startDatabase();
  await database.run(`${insertProduct}; ${insertEvent}`);
  const slow = await startSlowDatabase(database);

  // Сторінка довантажується, доки каталог мовчить, тож кінця завантаження не чекаємо.
  await page.goto(await startApp(slow.url), { waitUntil: "commit" });

  await expect(products(page).getByRole("status")).toHaveText("Loading products…");
  await expect(events(page).getByRole("status")).toHaveText("Loading events…");
  await expectWorkingStaticSections(page);
  await expect(products(page).getByRole("status")).toBeVisible();

  slow.release();
  await expect(products(page).getByRole("heading", { name: "Local Latte" })).toBeVisible();
  await expect(events(page).getByRole("heading", { name: "Local Tasting" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("Guest learns that there are no Products and Events yet", async ({ page, startApp, startDatabase }) => {
  const database = await startDatabase();
  await page.goto(await startApp(database.url));

  await expect(
    products(page).getByText("There are no products yet. Please check back soon."),
  ).toBeVisible();
  await expect(products(page).getByRole("alert")).toHaveCount(0);
  await expect(products(page).getByRole("list")).toHaveCount(0);
  await expect(products(page).getByRole("button")).toHaveCount(0);

  await expect(
    events(page).getByText("There are no events yet. Please check back soon."),
  ).toBeVisible();
  await expect(events(page).getByRole("alert")).toHaveCount(0);
  await expect(events(page).getByRole("list")).toHaveCount(0);
  await expect(events(page).getByRole("button")).toHaveCount(0);

  await expectWorkingStaticSections(page);
});

test("Guest still sees Products when only Events fail", async ({ page, startApp, startDatabase }) => {
  const database = await startDatabase();
  await database.run(`${insertProduct}; DROP TABLE "Event"`);
  await page.goto(await startApp(database.url));

  await expect(events(page).getByRole("alert")).toBeVisible();
  await expect(products(page).getByRole("heading", { name: "Local Latte" })).toBeVisible();
  await expect(products(page).getByRole("alert")).toHaveCount(0);
  await expectWorkingStaticSections(page);
});

test("Guest still sees Events when only Products fail", async ({ page, startApp, startDatabase }) => {
  const database = await startDatabase();
  await database.run(`${insertEvent}; DROP TABLE "Product"`);
  await page.goto(await startApp(database.url));

  await expect(products(page).getByRole("alert")).toBeVisible();
  await expect(events(page).getByRole("heading", { name: "Local Tasting" })).toBeVisible();
  await expect(events(page).getByRole("alert")).toHaveCount(0);
  await expectWorkingStaticSections(page);
});

test("Guest is not left waiting for a catalogue that never answers", async ({
  page,
  startApp,
  startDatabase,
  startSlowDatabase,
}) => {
  test.setTimeout(90_000);
  const failure = products(page).getByRole("alert");
  const slow = await startSlowDatabase(await startDatabase());

  // База не приймає з'єднання.
  await page.goto(await startApp(slow.url), { waitUntil: "commit" });
  await expect(failure).toBeVisible({ timeout: 20_000 });

  // Після відновлення каталог працює без перезапуску застосунку.
  slow.release();
  await page.reload();
  await expect(products(page).getByText("There are no products yet.")).toBeVisible();

  // База замовкає вже після з'єднання.
  slow.hold();
  await page.reload({ waitUntil: "commit" });
  await expect(failure).toBeVisible({ timeout: 20_000 });
});
