import { expect, test, type Page } from "@playwright/test";

const footer = (page: Page) => page.getByRole("contentinfo");

for (const { name, section } of [
  { name: "Home", section: "New Cafe by Star Coffee" },
  { name: "Advantages", section: "Advantages" },
  { name: "We make", section: "We make delicious" },
  { name: "Products", section: "Our New Products" },
  { name: "Events", section: "Our New Events" },
  { name: "Contacts", section: "Our Contacts" },
]) {
  test(`Guest goes from ${name} in the footer to its section`, async ({ page }) => {
    await page.goto("/");
    // Products і Events довантажуються окремо й можуть зсунути сторінку під час прокручування.
    await expect(page.getByRole("status")).toHaveCount(0);

    const link = footer(page)
      .getByRole("navigation", { name: "Footer" })
      .getByRole("link", { name, exact: true });
    await link.scrollIntoViewIfNeeded();
    await link.click();

    // Секція починається біля верху екрана, а не лише десь на ньому.
    const target = page.getByRole("region", { name: section, exact: true });
    await expect
      .poll(async () => Math.abs((await target.boundingBox())?.y ?? Infinity))
      .toBeLessThan(120);
  });
}

test("Guest returns to the start of the page from the footer", async ({ page }) => {
  await page.goto("/");

  const backToTop = footer(page).getByRole("link", { name: "Back to top" });
  await backToTop.scrollIntoViewIfNeeded();
  await backToTop.click();

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("Guest finds the contacts in the footer", async ({ page }) => {
  await page.goto("/");

  await expect(footer(page).getByText("Star Coffee", { exact: true })).toBeVisible();
  await expect(footer(page).getByText("@starcoffee.demo")).toBeVisible();
  await expect(footer(page).getByRole("link", { name: "+1-202-555-0100" })).toHaveAttribute(
    "href",
    "tel:+12025550100",
  );
});
