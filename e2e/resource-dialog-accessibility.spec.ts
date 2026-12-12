import { test, expect } from "@playwright/test";

test("panel wiedzy obsługuje Escape i nie wypuszcza fokusu poza dialog", async ({ page }) => {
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

  const focusableElements = dialog.locator(
    'a[href]:visible, button:not([disabled]):visible, input:not([disabled]):visible, select:not([disabled]):visible, textarea:not([disabled]):visible, summary:visible, [tabindex]:not([tabindex="-1"]):visible',
  );
  const lastFocusable = focusableElements.last();
  await lastFocusable.focus();
  await page.keyboard.press("Tab");
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(lastFocusable).toBeFocused();
});
