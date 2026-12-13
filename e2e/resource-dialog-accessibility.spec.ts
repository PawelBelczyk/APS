import { test, expect } from "@playwright/test";

test("panel wiedzy obsługuje Escape i blokuje fokus poza dialogiem", async ({ page }) => {
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Otwórz bazę wiedzy" });
  await trigger.click();

  const dialog = page.getByRole("dialog", { name: "Baza wiedzy" });
  await expect(dialog).toBeVisible();

  const closeButton = dialog.getByRole("button", { name: "Zamknij panel" });
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(dialog).toBeVisible();

  await trigger.focus();
  await page.keyboard.press("Tab");
  await expect(closeButton).toBeFocused();
});
