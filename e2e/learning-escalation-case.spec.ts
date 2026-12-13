import { test, expect } from "@playwright/test";

test("case-based learning teaches escalation after a reported severe prior reaction", async ({ page }) => {
  await page.goto("/");
  await page.locator(".training-section-disclosure").nth(1).locator("summary").click();

  const academy = page.locator(".academy-case-learning");
  for (let index = 0; index < 4; index += 1) {
    await academy.getByRole("button", { name: "Następny →" }).click();
  }

  await expect(academy.getByText("Ciężka reakcja po wcześniejszym szczepieniu")).toBeVisible();
  await academy.getByRole("radio").nth(2).check();
  await academy.getByRole("button", { name: "Sprawdź odpowiedź" }).click();

  await expect(academy.getByText("Dobrze — wybrano właściwy krok.")).toBeVisible();
  await expect(academy.getByText("Jak postąpić w praktyce?")).toBeVisible();
  await expect(academy.getByText(/skieruj do konsultacji lekarskiej/)).toBeVisible();
  await expect(academy.getByText(/nie diagnozuje anafilaksji/)).toBeVisible();
});
