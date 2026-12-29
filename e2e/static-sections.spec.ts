import { expect, test } from "@playwright/test";

test("Guest understands from the hero that this is a coffee shop", async ({ page }) => {
  await page.goto("/");

  const hero = page.getByRole("region", { name: "New Cafe by Star Coffee" });
  await expect(hero.getByRole("heading", { level: 1 })).toBeInViewport();
  await expect(
    hero.getByText("Take time to enjoy the most harmonious drinks at the new Star Coffee."),
  ).toBeVisible();
  await expect(hero.getByRole("img", { name: "White coffee cup with a black lid" })).toBeInViewport();
  await expect(hero.getByRole("listitem")).toHaveText([
    /9k\+\s*Premium Guests/,
    /2k\+\s*Happy Customers/,
    /28\+\s*Awards Won/,
  ]);
  await expect(hero.getByText("45%")).toBeVisible();
});

test("Guest goes from the hero to Products", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "Select a coffee" }).click();

  await expect(page.getByRole("heading", { name: "Our New Products" })).toBeInViewport();
});

test("Guest goes from the hero to the advantages", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "More", exact: true }).click();

  const advantages = page.getByRole("list", { name: "Advantages" });
  await expect(advantages.getByRole("heading", { name: "Tasty" })).toBeInViewport();
  await expect(advantages.getByRole("listitem")).toHaveText([
    /Tasty\s*We have the most delicious coffee/,
    /Fast\s*Our cafe will serve you quickly/,
    /Available\s*Our cafe serves coffee at the most pleasant prices/,
  ]);
});

test("Guest reads how coffee is made and finds Cooking Process unavailable", async ({ page }) => {
  await page.goto("/");

  const section = page.getByRole("region", { name: "We make delicious" });
  await expect(
    section.getByText(
      "We have already made more than 100,000 orders for you and your loved ones, and every cup is brewed with care.",
    ),
  ).toBeVisible();
  await expect(section.getByRole("img", { name: "Latte on a wooden counter by the window" })).toBeVisible();

  const cooking = section.getByRole("button", { name: "Cooking Process" });
  await expect(section.getByText("Coming soon")).toBeVisible();
  await expect(cooking).toHaveAccessibleDescription("Coming soon");
  await expect(cooking).toHaveAttribute("aria-disabled", "true");

  // Попередній елемент у порядку Tab: «More» у hero.
  await page.getByRole("link", { name: "More", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(cooking).toBeFocused();

  // Каталог довантажується окремо й міг би змінити текст сторінки під час перевірки.
  await expect(page.getByRole("status")).toHaveCount(0);
  const before = await page.locator("body").innerText();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  await expect(page).toHaveURL("/");
  expect(await page.locator("body").innerText()).toBe(before);
});

for (const { reducedMotion, outcome } of [
  { reducedMotion: "no-preference", outcome: "scrolls smoothly" },
  { reducedMotion: "reduce", outcome: "jumps without animation" },
] as const) {
  test(`Guest ${outcome} when the motion setting is ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");

    // Проміжні положення сторінки є лише тоді, коли прокручування анімоване.
    const positions = await page
      .getByRole("link", { name: "Select a coffee" })
      .evaluate(async (link: HTMLElement) => {
        const seen = new Set<number>();
        const finished = new Promise((resolve) =>
          document.addEventListener("scrollend", resolve, { once: true }),
        );
        document.addEventListener("scroll", () => seen.add(window.scrollY));
        link.click();
        await finished;
        return seen.size;
      });

    if (reducedMotion === "reduce") expect(positions).toBe(1);
    else expect(positions).toBeGreaterThan(2);
  });
}
