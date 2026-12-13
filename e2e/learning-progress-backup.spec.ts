import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test(
  "learner can download a backup of learning progress without patient records",
  async ({ page }) => {
    await page.goto("/");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Pobierz kopię postępów" }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(
      /^akademia-aps-postepy-\d{4}-\d{2}-\d{2}\.json$/,
    );
    const filePath = await download.path();
    expect(filePath).not.toBeNull();

    const backup = JSON.parse(await readFile(filePath!, "utf8"));
    expect(backup).toMatchObject({
      format: "akademia-aps-learning-progress",
      version: 1,
      includesPatientData: false,
    });
    expect(backup.progress).toHaveProperty("scenarios");
    expect(backup.progress).toHaveProperty("tracks");
    expect(backup.progress).toHaveProperty("cases");
    expect(JSON.stringify(backup)).not.toContain("patientRecords");
  },
);
