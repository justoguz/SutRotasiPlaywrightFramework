import { Locator, Page, expect } from "@playwright/test";
import LoginPage from "./loginPage";
import { text } from "node:stream/consumers";

export default class ProductsPage extends LoginPage {
  readonly productsMenu: Locator;

  readonly createProductOpenButton: Locator;
  readonly createProductModal: Locator;

  readonly nameInput: Locator;
  readonly productCodeInput: Locator;
  readonly vatRateInput: Locator;
  readonly unitSelect: Locator;

  readonly submitCreateButton: Locator;

  readonly deleteConfirmModal: Locator;
  readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    super(page);

    this.productsMenu = page.locator('a:has-text("Ürün İşlemleri")');

    this.createProductOpenButton = page.locator('button:has-text("Ürün Oluştur")');
    this.createProductModal = page.locator("#createProductModal");

    this.nameInput = this.createProductModal.locator('input[name="name"]');
    this.productCodeInput = this.createProductModal.locator('input[name="productCode"]');
    this.vatRateInput = this.createProductModal.locator('input[name="vatRate"]');
    this.unitSelect = this.createProductModal.locator('select[name="unitId"]');

    this.submitCreateButton = this.createProductModal.locator('button[type="submit"]:has-text("Oluştur")');

    this.deleteConfirmModal = page.locator("#deleteConfirmModal");
    this.confirmDeleteButton = this.deleteConfirmModal.locator(
      'button.btn-primary:has-text("Onayla")'
    );
  }

  async openProducts(): Promise<void> {
    await this.clickElement(this.productsMenu);
    await this.stabilize();
  }

  async openCreateProductModal(): Promise<void> {
    await this.clickElement(this.createProductOpenButton);
    await expect(this.createProductModal).toBeVisible({ timeout: this.defaultTimeout });
  }

  async selectUnitByName(unitName: string): Promise<void> {
    await this.waitForElement(this.unitSelect);
    await this.unitSelect.selectOption({ label: unitName });
  }

  async selectFirstExistingUnit(): Promise<void> {
    await this.waitForElement(this.unitSelect);

    const options = this.unitSelect.locator("option");
    const labels = (await options.allTextContents())
      .map((t) => t.replace(/\s+/g, " ").trim())
      .filter(Boolean);

    const candidate = labels.find((t) => !/Birim Seçiniz/i.test(t));
    if (!candidate) throw new Error("No valid unit option found");

    await this.unitSelect.selectOption({ label: candidate });
  }

  async createProduct(data: {
    name: string;
    productCode: string;
    vatRate: string;
    unitName?: string;
  }): Promise<void> {
    await this.openCreateProductModal();

    await this.typeText(this.nameInput, data.name);
    await this.typeText(this.productCodeInput, data.productCode);
    await this.typeText(this.vatRateInput, data.vatRate);

    if (data.unitName && data.unitName.trim().length > 0) {
      await this.selectUnitByName(data.unitName);
    } else {
      await this.selectFirstExistingUnit();
    }

    await this.clickElement(this.submitCreateButton);

    await expect(this.createProductModal).toBeHidden({ timeout: this.defaultTimeout });
    await this.stabilize();
  }

  async expectProductRowVisible(productName: string): Promise<void> {
    const row = this.page.getByRole("row").filter({ hasText: productName }).first();
    await expect(row).toBeVisible({ timeout: this.defaultTimeout });
  }

  async deleteProductByName(productName: string): Promise<void> {
    const row = this.page.getByRole("row").filter({ hasText: productName }).first();
    await expect(row).toBeVisible({ timeout: this.defaultTimeout });

    const deleteButton = row.getByRole("button", { name: /sil/i }).first();
    await expect(deleteButton).toBeVisible({ timeout: this.defaultTimeout });
    await deleteButton.click();

    await expect(this.deleteConfirmModal).toBeVisible({ timeout: this.defaultTimeout });
    await expect(this.confirmDeleteButton).toBeVisible({ timeout: this.defaultTimeout });
    await this.confirmDeleteButton.click();

    await expect(this.deleteConfirmModal).toBeHidden({ timeout: this.defaultTimeout });
    await this.stabilize();
  }
}
