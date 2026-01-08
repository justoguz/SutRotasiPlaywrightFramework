import { test, expect } from "@playwright/test";
import DriversPage from "../../pages/driversPage";
import urlData from "../../data/url.json";

test.describe("Drivers Page", () => {
  test("Driver create modal açılmalı", async ({ page }) => {
    const driversPage = new DriversPage(page);

    await driversPage.open(urlData.sutrotasi.url);
    await driversPage.login("lastadmintest", "test123");

    await driversPage.driversMenu.click();
    await driversPage.addDriverButton.click();

    await expect(driversPage.createDriverModal).toBeVisible();
  });
});
