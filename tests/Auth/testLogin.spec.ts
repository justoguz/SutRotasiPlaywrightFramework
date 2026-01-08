import { test, expect } from "@playwright/test";
import LoginPage from "../../pages/loginPage";
import urlData from "../../data/url.json";

test.describe("Süt Rotası Admin Login", () => {
  test("Login should succeed", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open(urlData.sutrotasi.url);
    await loginPage.login("lastadmintest", "test123");

    await expect(page).toHaveURL(/schedule/i);
  });
});
