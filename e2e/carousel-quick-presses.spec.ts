import { expect, test } from "./local-app";

test("Guest pages one Product per press even when pressing quickly", async ({
  page,
  startApp,
  startDatabase,
}) => {
  // На desktop видно три картки, тож для кількох кроків потрібно більше Product, ніж є на сайті.
  const database = await startDatabase();
  await database.run(`
    INSERT INTO "Product" (id, name, description, price, "volumeMl", "imagePath", "imageAlt", "displayOrder")
    SELECT 'local-' || n, 'Local ' || n, 'Milky', 450, 300, '/images/products/cup-kraft.webp', 'Latte', n
    FROM generate_series(1, 9) AS n`);
  await page.goto(await startApp(database.url));

  const list = page.getByRole("list", { name: "Products" });
  const next = page.getByRole("button", { name: "Next Products" });
  const previous = page.getByRole("button", { name: "Previous Products" });
  /** Номер першої видимої картки, рахуючи з 1; дробовий, доки список рухається. */
  const firstVisible = () =>
    list.evaluate((element) => {
      const [first, second] = element.children;
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      return Number((element.scrollLeft / step + 1).toFixed(1));
    });

  await expect(next).toBeEnabled();
  await next.focus();
  for (let press = 0; press < 4; press += 1) {
    await page.keyboard.press("Enter");
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(1_500);
  expect(await firstVisible()).toBe(5);

  await previous.focus();
  for (let press = 0; press < 2; press += 1) {
    await page.keyboard.press("Enter");
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(1_500);
  expect(await firstVisible()).toBe(3);
});
