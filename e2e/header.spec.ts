import { expect, test, type Page } from "@playwright/test";

const burger = (page: Page) => page.getByRole("banner").getByRole("button", { name: "Menu" });

function navigationLink(page: Page, name: string) {
  return page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true });
}

/** На мобільній ширині посилання сховані за «бургером». */
async function showNavigation(page: Page) {
  if (test.info().project.name === "mobile") await burger(page).click();
}

test("Guest sees the Star Coffee logo in the header", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("banner").getByText("Star Coffee", { exact: true })).toBeInViewport();
});

for (const name of ["Select", "Shop"]) {
  test(`Guest goes from ${name} in the header to Products`, async ({ page }) => {
    await page.goto("/");

    await showNavigation(page);
    await navigationLink(page, name).click();

    await expect(page.getByRole("heading", { name: "Our New Products" })).toBeInViewport();
  });
}

test("Guest returns to the start of the page with Home", async ({ page }) => {
  await page.goto("/");
  // Шапка ще видима, але сторінка вже не на початку.
  await page.evaluate(() => window.scrollTo({ top: 30, behavior: "instant" }));

  await showNavigation(page);
  await navigationLink(page, "Home").click();

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test.describe("mobile menu", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "На desktop навігація видима без «бургера»");
    await page.goto("/");
  });

  test("Guest finds the navigation behind the burger", async ({ page }) => {
    await expect(burger(page)).toHaveAttribute("aria-expanded", "false");
    await expect(navigationLink(page, "Home")).toBeHidden();

    await burger(page).click();

    await expect(burger(page)).toHaveAttribute("aria-expanded", "true");
    for (const name of ["Home", "Select", "Shop"]) {
      await expect(navigationLink(page, name)).toBeVisible();
    }

    await burger(page).click();

    await expect(burger(page)).toHaveAttribute("aria-expanded", "false");
    await expect(navigationLink(page, "Home")).toBeHidden();
  });

  test("Guest sees the menu close after choosing a link", async ({ page }) => {
    await burger(page).click();
    await navigationLink(page, "Shop").click();

    await expect(navigationLink(page, "Shop")).toBeHidden();
    await expect(burger(page)).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("heading", { name: "Our New Products" })).toBeInViewport();
  });

  test("Guest opens, walks through and closes the menu from the keyboard", async ({ page }) => {
    await page.keyboard.press("Tab");
    await expect(burger(page)).toBeFocused();
    await expect(burger(page)).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");

    for (const name of ["Home", "Select", "Shop"]) {
      await page.keyboard.press("Tab");
      await expect(navigationLink(page, name)).toBeFocused();
      await expect(navigationLink(page, name)).toHaveCSS("outline-style", "solid");
    }

    await page.keyboard.press("Escape");

    await expect(navigationLink(page, "Shop")).toBeHidden();
    await expect(burger(page)).toHaveAttribute("aria-expanded", "false");
    await expect(burger(page)).toBeFocused();
  });
});
