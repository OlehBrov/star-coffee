import type { Page } from "@playwright/test";
import { expect, test } from "./local-app";

const events = (page: Page) => page.getByRole("region", { name: "Our New Events" });

const insertEvents = (count: number) => `
  INSERT INTO "Event" (id, name, description, "imagePath", "imageAlt", "displayOrder")
  SELECT 'local-' || n, 'Local Event ' || n, 'Description ' || n,
         '/images/events/instagram.jpg', 'Photo ' || n, n
  FROM generate_series(1, ${count}) AS n`;

test("Guest learns about an Event from its image, name and description", async ({
  page,
  startApp,
  startDatabase,
}) => {
  const database = await startDatabase();
  await database.run(insertEvents(2));
  await page.goto(await startApp(database.url));

  await expect(events(page).getByRole("heading", { level: 2 })).toHaveText("Our New Events");
  await expect(
    events(page).getByText(
      "Special offers, tours and good company: see what is going on at Star Coffee.",
    ),
  ).toBeVisible();

  const card = events(page).getByRole("listitem").first();
  await expect(card.getByRole("heading", { name: "Local Event 1" })).toBeVisible();
  await expect(card.getByText("Description 1")).toBeVisible();

  const image = card.getByRole("img", { name: "Photo 1" });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBeGreaterThan(0);
});

test("Guest finds an Event's More unavailable but reachable from the keyboard", async ({
  page,
  startApp,
  startDatabase,
}) => {
  const database = await startDatabase();
  await database.run(insertEvents(2));
  await page.goto(await startApp(database.url));

  const [first, second] = [0, 1].map((index) => events(page).getByRole("listitem").nth(index));
  const more = second.getByRole("button", { name: "More" });
  await expect(second.getByText("Coming soon")).toBeVisible();
  await expect(more).toHaveAccessibleDescription("Coming soon");
  await expect(more).toHaveAttribute("aria-disabled", "true");

  await first.getByRole("button", { name: "More" }).focus();
  await page.keyboard.press("Tab");
  await expect(more).toBeFocused();

  // Каталог довантажується окремо й міг би змінити текст сторінки під час перевірки.
  await expect(page.getByRole("status")).toHaveCount(0);
  const url = page.url();
  const before = await page.locator("body").innerText();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  await expect(page).toHaveURL(url);
  expect(await page.locator("body").innerText()).toBe(before);
});

test("Guest sees every Event within the page however many there are", async ({
  page,
  startApp,
  startDatabase,
}) => {
  const database = await startDatabase();
  const address = await startApp(database.url);
  const { width } = page.viewportSize()!;

  for (const count of [1, 3, 5, 6]) {
    await database.run(`DELETE FROM "Event"; ${insertEvents(count)}`);
    await page.goto(address);

    const cards = events(page).getByRole("listitem");
    await expect(cards).toHaveCount(count);
    const boxes = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const { left, right, top, bottom } = element.getBoundingClientRect();
        return { left, right, top, bottom };
      }),
    );
    for (const box of boxes) {
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
    }
    // На мобільному картки стоять одна під одною.
    if (width < 1024) {
      for (let index = 1; index < boxes.length; index++) {
        expect(boxes[index].top).toBeGreaterThanOrEqual(boxes[index - 1].bottom);
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
