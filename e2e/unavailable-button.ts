import { expect, type Locator } from "@playwright/test";

/** Кнопка у фокусі оголошує, що дії ще немає, а натискання клавіш нічого не змінює. */
export async function expectDoesNothing(button: Locator) {
  const page = button.page();
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-disabled", "true");
  await expect(button).toHaveAccessibleDescription("Coming soon");

  // Каталог довантажується окремо й міг би змінити текст сторінки під час перевірки.
  await expect(page.getByRole("status")).toHaveCount(0);
  const url = page.url();
  const before = await page.locator("body").innerText();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  await expect(page).toHaveURL(url);
  expect(await page.locator("body").innerText()).toBe(before);
}
