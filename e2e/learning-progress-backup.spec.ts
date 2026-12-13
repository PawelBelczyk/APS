import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test(
  "learner can export and restore a backup of learning progress without patient records",
  async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "aps.learning-progress.v1",
        JSON.stringify({
          version: 1,
          scenarios: {
            "sample-scenario": {
              attempts: 3,
              correctDecisions: 2,
              totalScore: 20,
              totalMistakes: 1,
              bestScore: 10,
              lastCompletedAt: "2026-12-13T08:00:00.000Z",
            },
          },
        }),
      );
    });
    await page.reload();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Pobierz kopię postępów" }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/^akademia-aps-postepy-\d{4}-\d{2}-\d{2}\.json$/);
    const filePath = await download.path();
    expect(filePath).not.toBeNull();

    const backup = JSON.parse(await readFile(filePath!, "utf8"));
    expect(backup).toMatchObject({
      format: "akademia-aps-learning-progress",
      version: 1,
      includesPatientData: false,
    });
    expect(backup.progress.scenarios.scenarios["sample-scenario"].attempts).toBe(3);
    expect(backup.progress).toHaveProperty("tracks");
    expect(backup.progress).toHaveProperty("cases");
    expect(JSON.stringify(backup)).not.toContain("patientRecords");

    await page.evaluate(() => {
      localStorage.setItem(
        "aps.learning-progress.v1",
        JSON.stringify({ version: 1, scenarios: {} }),
      );
    });
    page.on("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Przywróć kopię" }).click();
    await page.getByLabel("Wybierz kopię postępów").setInputFiles(filePath!);

    await expect(
      page.getByRole("button", { name: "Przywróć kopię" }),
    ).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(() => {
          const saved = JSON.parse(
            localStorage.getItem("aps.learning-progress.v1") ?? "{}",
          );
          return saved.scenarios?.["sample-scenario"]?.attempts;
        }),
      )
      .toBe(3);
  },
);
