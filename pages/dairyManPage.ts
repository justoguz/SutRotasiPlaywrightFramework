import { Locator, Page, expect } from "@playwright/test";
import LoginPage from "./loginPage";

export default class DairyMansPage extends LoginPage {
  readonly dairyMansMenu: Locator;

  readonly addDairyManButton: Locator;
  readonly addDairyManModal: Locator;

  readonly nameInput: Locator;
  readonly surnameInput: Locator;
  readonly tcknInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly emailInput: Locator;
  readonly provinceInput: Locator;
  readonly districtInput: Locator;
  readonly addressTextArea: Locator;
  readonly buildingNumberInput: Locator;
  readonly routeSelect: Locator;

  readonly submitCreateButton: Locator;

  readonly searchInput: Locator;

  readonly deleteConfirmModal: Locator;
  readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    super(page);

    this.dairyMansMenu = page.locator('a[href="/dairy-mans"]');

    this.addDairyManButton = page.locator(
      'button:has-text("Süt Üreticisi Oluştur")'
    );

    this.addDairyManModal = page.locator("#addDairyManModal");

    this.nameInput = this.addDairyManModal.locator('input[name="name"]');
    this.surnameInput = this.addDairyManModal.locator('input[name="surname"]');
    this.tcknInput = this.addDairyManModal.locator('input[name="tckn"]');
    this.phoneNumberInput =
      this.addDairyManModal.locator('input[name="phoneNumber"]');
    this.emailInput = this.addDairyManModal.locator('input[name="email"]');
    this.provinceInput = this.addDairyManModal.locator('input[name="province"]');
    this.districtInput = this.addDairyManModal.locator('input[name="district"]');
    this.addressTextArea = this.addDairyManModal.locator('textarea[name="address"]');
    this.buildingNumberInput =
      this.addDairyManModal.locator('input[name="buildingNumber"]');
    this.routeSelect = this.addDairyManModal.locator('select[name="routeId"]');

    this.submitCreateButton =
      this.addDairyManModal.locator('button[type="submit"]');

    this.searchInput = page
      .locator('input[type="search"], input[placeholder*="Arama..."]')
      .first();

    this.deleteConfirmModal = page.locator("#deleteConfirmModal");
    this.confirmDeleteButton =
      this.deleteConfirmModal.locator('button:has-text("Sil")');
  }

  async openDairyMans(): Promise<void> {
    await this.clickElement(this.dairyMansMenu);
    await this.stabilize();
  }

  async openCreateDairyManModal(): Promise<void> {
    await this.clickElement(this.addDairyManButton);
    await expect(this.addDairyManModal).toBeVisible({
      timeout: this.defaultTimeout,
    });
  }

  async selectRoute(routeName: string): Promise<void> {
    await this.waitForElement(this.routeSelect);
    await this.routeSelect.selectOption({ label: routeName });
  }

  async selectFirstExistingRoute(): Promise<void> {
    await this.waitForElement(this.routeSelect);

    const options = this.routeSelect.locator("option");
    const count = await options.count();
    if (count === 0) throw new Error("Route options not found");

    const labels = (await options.allTextContents())
      .map((t) => t.replace(/\s+/g, " ").trim())
      .filter(Boolean);

    const candidate =
      labels.find((t) => !/seç|select|rota/i.test(t)) ?? labels[0];

    if (!candidate) throw new Error("No valid route option found");

    await this.routeSelect.selectOption({ label: candidate });
  }

  async createDairyMan(data: {
  name: string;
  surname: string;
  tckn: string;
  phoneNumber: string;
  email: string;
  province: string;
  district: string;
  address: string;
  buildingNumber: string;
  routeName: string;
}): Promise<void> {
  await this.openCreateDairyManModal();

  await this.typeText(this.nameInput, data.name);
  await this.typeText(this.surnameInput, data.surname);
  await this.typeText(this.phoneNumberInput, data.phoneNumber);
  await this.typeText(this.provinceInput, data.province);
  await this.typeText(this.districtInput, data.district);
  await this.typeText(this.addressTextArea, data.address);
  await this.typeText(this.buildingNumberInput, data.buildingNumber);

  await this.selectRoute(data.routeName);

  await this.typeText(this.emailInput, data.email);
  await this.typeText(this.tcknInput, data.tckn);

  await this.clickElement(this.submitCreateButton);

  await expect(this.addDairyManModal).toBeHidden({
    timeout: this.defaultTimeout,
  });
  await this.stabilize();
}

  async searchDairyMan(query: string): Promise<void> {
    await this.waitForElement(this.searchInput);
    await this.searchInput.fill("");
    await this.searchInput.type(query, { delay: 80 });
    await this.page.keyboard.press("Enter").catch(() => {});
    await this.stabilize();
  }

  async expectDairyManInTableVisible(fullName: string): Promise<void> {
    const table = this.page
      .getByRole("table")
      .filter({ hasText: fullName })
      .first();
    await expect(table).toBeVisible({ timeout: this.defaultTimeout });
  }

  async clickDairyManTable(fullName: string): Promise<void> {
    const table = this.page
      .getByRole("table")
      .filter({ hasText: fullName })
      .first();
    await expect(table).toBeVisible({ timeout: this.defaultTimeout });
    await table.click();
    await this.stabilize();
  }

  async deleteDairyManByFullName(fullName: string): Promise<void> {
    const row = this.page.getByRole("row").filter({ hasText: fullName }).first();
    await expect(row).toBeVisible({ timeout: this.defaultTimeout });

    const deleteBtn = row.getByRole("button", { name: /sil/i }).first();
    await this.clickElement(deleteBtn);

    await expect(this.deleteConfirmModal).toBeVisible({
      timeout: this.defaultTimeout,
    });
    await this.clickElement(this.confirmDeleteButton);

    await expect(this.deleteConfirmModal).toBeHidden({
      timeout: this.defaultTimeout,
    });
    await this.stabilize();
  }
}
