import { expect, test } from "@playwright/test";

test("Guest finds the Instagram and phone in Contacts", async ({ page }) => {
  await page.goto("/");

  const contacts = page.getByRole("region", { name: "Our Contacts" });
  await expect(contacts.getByRole("heading", { level: 2 })).toBeVisible();
  await expect(contacts.getByText("Questions or ideas? Message us or give us a call.")).toBeVisible();
  await expect(
    contacts.getByRole("img", { name: "Brick building with strings of lights" }),
  ).toBeVisible();
  await expect(contacts.getByText("@starcoffee.demo")).toBeVisible();
  await expect(contacts.getByRole("link", { name: "+1-202-555-0100" })).toHaveAttribute(
    "href",
    "tel:+12025550100",
  );
});
