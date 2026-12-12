import { test, expect } from "@playwright/test";

test("Akademia udostępnia manifest i zasoby aplikacji instalowalnej", async ({ page, request }) => {
  const manifestResponse = await request.get("/manifest.webmanifest");
  expect(manifestResponse.ok()).toBeTruthy();

  const manifest = await manifestResponse.json();
  expect(manifest.name).toBe("Akademia APS");
  expect(manifest.display).toBe("standalone");
  expect(manifest.start_url).toBe("/");
  expect(manifest.icons).toContainEqual(
    expect.objectContaining({ src: "/icons/aps.svg", type: "image/svg+xml" }),
  );

  const iconResponse = await request.get("/icons/aps.svg");
  expect(iconResponse.ok()).toBeTruthy();

  const workerResponse = await request.get("/sw.js");
  expect(workerResponse.ok()).toBeTruthy();
  expect(await workerResponse.text()).toContain("akademia-aps-shell-v1");

  await page.goto("/");
  await expect(page).toHaveTitle(/Akademia APS/);
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
    "href",
    "/manifest.webmanifest",
  );
});
