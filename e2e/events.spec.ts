import type { Page } from "@playwright/test";
import { insertEvents, numbered } from "./catalog-records";
import { expect, test } from "./shared-database";
import { expectDoesNothing } from "./unavailable-button";

const events = (page: Page) => page.getByRole("region", { name: "Our New Events" });

const eventCard = (page: Page, name: string) =>
  events(page)
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name, exact: true }) });

test("Guest learns about an Event from its image, name and description", async ({
  page,
  sharedDatabase,
}) => {
  await insertEvents(sharedDatabase, [
    { id: "a", name: "Test Tasting", description: "Try every roast", imageAlt: "Tasting table" },
  ]);
  await page.goto("/");

  await expect(events(page).getByRole("heading", { level: 2 })).toHaveText("Our New Events");
  await expect(
    events(page).getByText(
      "Special offers, tours and good company: see what is going on at Star Coffee.",
    ),
  ).toBeVisible();

  const card = eventCard(page, "Test Tasting");
  await expect(card.getByText("Try every roast")).toBeVisible();

  const image = card.getByRole("img", { name: "Tasting table" });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBeGreaterThan(0);
});

test("Guest finds an Event's More unavailable but reachable from the keyboard", async ({
  page,
  sharedDatabase,
}) => {
  await insertEvents(sharedDatabase, numbered("Event", 2));
  await page.goto("/");

  const second = eventCard(page, "Test Event 2");
  await expect(second.getByText("Coming soon")).toBeVisible();

  await eventCard(page, "Test Event 1").getByRole("button", { name: "More" }).focus();
  await page.keyboard.press("Tab");
  await expectDoesNothing(second.getByRole("button", { name: "More" }));
});

// Розкладка залежить від точної кількості Event, тому база локальна.
test("Guest sees every Event within the page however many there are", async ({
  page,
  startApp,
  startDatabase,
}) => {
  const database = await startDatabase();
  const address = await startApp(database.url);
  const { width } = page.viewportSize()!;

  // П'ять Event на desktop стоять 2 + 3, як у макеті; на мобільному картки одна під одною.
  for (const { count, desktopRows } of [
    { count: 1, desktopRows: [1] },
    { count: 3, desktopRows: [2, 1] },
    { count: 5, desktopRows: [2, 3] },
    { count: 6, desktopRows: [2, 3, 1] },
  ]) {
    await database.query(`DELETE FROM "Event"`);
    await insertEvents(database, numbered("Event", count));
    await page.goto(address);

    const cards = events(page).getByRole("listitem");
    await expect(cards).toHaveCount(count);
    const boxes = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const { left, right, top, bottom } = element.getBoundingClientRect();
        return { left, right, top, bottom };
      }),
    );

    // Новий ряд починає картка, що стоїть нижче за всі попередні. Решта стоїть праворуч від сусідньої.
    const rows: (typeof boxes)[] = [];
    for (const box of boxes) {
      const row = rows.at(-1);
      if (!row || box.top >= Math.max(...row.map(({ bottom }) => bottom))) {
        rows.push([box]);
        continue;
      }
      expect(box.top).toBeCloseTo(row[0].top, 0);
      expect(box.left).toBeGreaterThanOrEqual(row.at(-1)!.right);
      row.push(box);
    }
    expect(rows.map((row) => row.length)).toEqual(
      width < 1024 ? Array<number>(count).fill(1) : desktopRows,
    );

    // Кожен ряд заповнює ту саму ширину в межах екрана.
    for (const row of rows) {
      expect(row[0].left).toBeCloseTo(rows[0][0].left, 0);
      expect(row.at(-1)!.right).toBeCloseTo(rows[0].at(-1)!.right, 0);
    }
    expect(boxes[0].left).toBeGreaterThanOrEqual(0);
    expect(rows[0].at(-1)!.right).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
