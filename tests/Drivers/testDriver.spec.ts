import { test, expect } from "@playwright/test";
import DriversPage from "../../pages/driversPage";
import urlData from "../../data/url.json";
import { generateDriverData } from "../../utils/driverData";

test.describe("Driver Management – Create, Search and Delete Flow", () => {
  let driversPage: DriversPage;

  test.beforeEach(async ({ page }) => {
    driversPage = new DriversPage(page);

    await driversPage.open(urlData.sutrotasi.url);
    await driversPage.login("lastadmintest", "test123");
    await driversPage.openDrivers();
  });

  test("Create driver and verify via search bar", async ({ page }) => {
    const driver = generateDriverData();

    await driversPage.createDriver(driver);

    await page.reload({ waitUntil: "domcontentloaded" });

    const fullName = `${driver.name} ${driver.surname}`;

    await driversPage.searchDriver(driver.surname);
    await driversPage.expectDriverTableVisible(fullName);
    await driversPage.clickDriverTable(fullName);
  });

  test("Delete created driver after searching generated surname", async ({ page }) => {
    const driver = generateDriverData();

    await driversPage.createDriver(driver);

    await page.reload({ waitUntil: "domcontentloaded" });

    const fullName = `${driver.name} ${driver.surname}`;

    await driversPage.searchDriver(driver.surname);

    const row = page
      .getByRole("row")
      .filter({ hasText: fullName })
      .first();
    await expect(row).toBeVisible();

    const deleteButton = row.getByRole("button", { name: /sil/i }).first();
    await expect(deleteButton).toBeVisible();
    await deleteButton.click();

    const confirmModal = page.locator("#deleteConfirmModal");
    await expect(confirmModal).toBeVisible();

    const confirmButton = confirmModal
      .getByRole("button", { name: /onayla/i })
      .first();
    await expect(confirmButton).toBeVisible();
    await confirmButton.click();

    await expect(confirmModal).toBeHidden();
  });
});
