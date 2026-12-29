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

test("Guest pages on from where they scrolled the list by hand", async ({
  page,
  startApp,
  startDatabase,
}, testInfo) => {
  const database = await startDatabase();
  await database.run(`
    INSERT INTO "Product" (id, name, description, price, "volumeMl", "imagePath", "imageAlt", "displayOrder")
    SELECT 'local-' || n, 'Local ' || n, 'Milky', 450, 300, '/images/products/cup-kraft.webp', 'Latte', n
    FROM generate_series(1, 9) AS n`);
  await page.goto(await startApp(database.url));

  const list = page.getByRole("list", { name: "Products" });
  const next = page.getByRole("button", { name: "Next Products" });
  const previous = page.getByRole("button", { name: "Previous Products" });
  const offset = () =>
    list.evaluate((element) => {
      const [first, second] = element.children;
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      return {
        fromStart: element.scrollLeft / step,
        fromEnd: (element.scrollWidth - element.clientWidth - element.scrollLeft) / step,
      };
    });
  /** Натискає кнопку в ту саму мить, коли список доїхав до краю, а рух ще не вважається завершеним. */
  const pressAtTheEdge = (button: typeof next, edge: "start" | "end") =>
    button.evaluate(async (element: HTMLElement, edge) => {
      const list = document.querySelector('ul[aria-labelledby="products-heading"]')!;
      const left = () =>
        edge === "start"
          ? list.scrollLeft
          : list.scrollWidth - list.clientWidth - list.scrollLeft;
      while (left() > 1) await new Promise(requestAnimationFrame);
      element.click();
    }, edge);

  // Колесо повертає список на початок одразу після двох натискань.
  await expect(next).toBeEnabled();
  await next.click();
  await next.click();
  await expect.poll(async () => (await offset()).fromStart).toBeGreaterThan(0.5);
  await list.hover();
  await page.mouse.wheel(-5_000, 0);
  await pressAtTheEdge(next, "start");
  await page.waitForTimeout(1_500);
  expect((await offset()).fromStart).toBeCloseTo(1, 1);

  // Палець тягне список назад на початок.
  if (testInfo.project.name === "mobile") {
    await previous.click();
    await expect(previous).toBeDisabled();
    await page.waitForTimeout(700);
    await next.click();
    await expect.poll(async () => (await offset()).fromStart).toBeGreaterThan(0.5);
    const box = (await list.boundingBox())!;
    const y = box.y + 60;
    const session = await page.context().newCDPSession(page);
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", x?: number) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: x === undefined ? [] : [{ x, y }],
      });
    await touch("touchStart", box.x + 30);
    for (let moved = 20; moved <= 380; moved += 20) await touch("touchMove", box.x + 30 + moved);
    await pressAtTheEdge(next, "start");
    await touch("touchEnd");
    await page.waitForTimeout(1_500);
    expect((await offset()).fromStart).toBeCloseTo(1, 1);
  }

  // Shift+Tab переносить фокус на останню картку, і список їде до неї.
  await next.click();
  await previous.focus();
  await page.keyboard.press("Shift+Tab");
  await pressAtTheEdge(previous, "end");
  await page.waitForTimeout(1_500);
  // На мобільному останній крок коротший за повну картку.
  expect(Math.round((await offset()).fromEnd)).toBe(1);
});
