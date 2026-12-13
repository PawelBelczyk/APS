import { test, expect } from "@playwright/test";

test("Akademia udostępnia manifest i zasoby aplikacji instalowalnej", async ({ page, request }) => {
  const manifestResponse = await request.get("/manifest.webmanifest");
  expect(manifestResponse.ok()).toBeTruthy();

  const manifest = await manifestResponse.json();
  expect(manifest.name).toBe("Akademia APS");
  expect(manifest.short_name).toBe("APS");
  expect(manifest.display).toBe("standalone");
  expect(manifest.display_override).toContain("standalone");
  expect(manifest.start_url).toBe("./");
  expect(manifest.scope).toBe("./");
  expect(manifest.icons).toContainEqual(
    expect.objectContaining({ src: "./icons/aps.svg", sizes: "192x192" }),
  );
  expect(manifest.icons).toContainEqual(
    expect.objectContaining({ src: "./icons/aps.svg", sizes: "512x512" }),
  );

  const iconResponse = await request.get("/icons/aps.svg");
  expect(iconResponse.ok()).toBeTruthy();

  const workerResponse = await request.get("/sw.js");
  expect(workerResponse.ok()).toBeTruthy();
  expect(await workerResponse.text()).toContain("akademia-aps-shell-v4");

  await page.goto("/");
  await expect(page).toHaveTitle(/Akademia APS/);
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute("href", "./manifest.webmanifest");
});

test("aplikacja uruchamia się ponownie bez połączenia po pierwszym załadowaniu", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) throw new Error("Service Worker unavailable");
    await navigator.serviceWorker.ready;
  });

  await page.reload();
  await page.evaluate(async () => {
    if (!navigator.serviceWorker.controller) {
      await new Promise<void>((resolve) => {
        navigator.serviceWorker.addEventListener("controllerchange", () => resolve(), { once: true });
      });
    }
  });

  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".academy-question-screen")).toBeVisible();
  await expect(page.locator(".academy-game-option")).toHaveCount(3);
});
