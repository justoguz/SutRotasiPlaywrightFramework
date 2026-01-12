import { test, expect } from "@playwright/test";
import DairyMansPage from "../../pages/dairyManPage";
import urlData from "../../data/url.json";
import { generateDairyManData } from "../../utils/dairyManData";

test.describe("Dairy Man Management – Create, Search and Delete Flow", () => {
  let dairyMansPage: DairyMansPage;
  let createdFullName: string;

  test.beforeEach(async ({ page }) => {
    dairyMansPage = new DairyMansPage(page);

    await dairyMansPage.open(urlData.sutrotasi.url);
    await dairyMansPage.login("lastadmintest", "test123");
    await dairyMansPage.openDairyMans();
  });

  test('Create a new dairy man, verify it via search, then delete the same dairy man', async ({ page }) => {
    const dairyMan = generateDairyManData();

    await dairyMansPage.createDairyMan(dairyMan);

    await page.reload({ waitUntil: "domcontentloaded" });

    const fullName = `${dairyMan.name} ${dairyMan.surname}`;

    await dairyMansPage.searchDairyMan(dairyMan.surname);

    const row = page.getByRole("row").filter({ hasText: fullName }).first();
    await expect(row).toBeVisible();

    const deleteButton = row.getByRole("button", { name: /sil/i }).first();
    await expect(deleteButton).toBeVisible();
    await deleteButton.click();

    const confirmModal = page.locator("#deleteConfirmModal");
    await expect(confirmModal).toBeVisible();

    const confirmButton = confirmModal.getByRole("button", { name: /onayla/i }).first();
    await expect(confirmButton).toBeVisible();
    await confirmButton.click();

    await expect(confirmModal).toBeHidden();
  });

});
