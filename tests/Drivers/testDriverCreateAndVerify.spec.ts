import { test, expect } from "@playwright/test";
import DriversPage from "../../pages/driversPage";
import urlData from "../../data/url.json";
import { generateDriverData } from "../../utils/driverData";

test("Create driver and verify via search bar", async ({ page }) => {
    const driversPage = new DriversPage(page);

    await driversPage.open(urlData.sutrotasi.url);
    await driversPage.login("lastadmintest", "test123");

    await driversPage.openDrivers();

    const driver = generateDriverData();

    await driversPage.createDriver(driver);

    await page.reload({ waitUntil: "domcontentloaded" });

    const fullName = `${driver.name} ${driver.surname}`;

    await driversPage.searchDriver(driver.surname);
    await driversPage.expectDriverTableVisible(fullName);
    await driversPage.clickDriverTable(fullName);

});
