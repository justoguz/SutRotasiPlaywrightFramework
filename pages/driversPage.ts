import { Locator, Page, expect } from "@playwright/test";
import LoginPage from "./loginPage";

export default class DriversPage extends LoginPage {
    readonly driversMenu: Locator;
    readonly addDriverButton: Locator;
    readonly addDriverModal: Locator;
    readonly nameInput: Locator;
    readonly surnameInput: Locator;
    readonly tcknInput: Locator;
    readonly phoneNumberInput: Locator;
    readonly emailInput: Locator;
    readonly submitCreateButton: Locator;
    readonly searchInput: Locator;
    readonly deleteButtonInRow: (fullName: string) => Locator;
    readonly deleteConfirmModal: Locator;
    readonly confirmDeleteButton: Locator;

    constructor(page: Page) {
        super(page);
        this.driversMenu = page.locator('a[href="/drivers"]');
        this.addDriverButton = page.locator('button:has-text("Araç Sürücüsü Oluştur")');
        this.addDriverModal = page.locator('#addDriverModal');

        this.nameInput = this.addDriverModal.locator('input[name="name"]');
        this.surnameInput = this.addDriverModal.locator('input[name="surname"]');
        this.tcknInput = this.addDriverModal.locator('input[name="tckn"]');
        this.phoneNumberInput = this.addDriverModal.locator('input[name="phoneNumber"]');
        this.emailInput = this.addDriverModal.locator('input[name="email"]');
        this.submitCreateButton = this.addDriverModal.locator('button[type="submit"]');
        this.searchInput = page.locator('input[type="search"], input[placeholder*="Arama..."]').first();
        this.deleteConfirmModal = page.locator('#deleteConfirmModal');
        this.confirmDeleteButton = this.deleteConfirmModal.locator('button:has-text("Sil")');

    }

    async openDrivers(): Promise<void> {
        await this.clickElement(this.driversMenu);
        await this.stabilize();
    }

    async openCreateDriverModal(): Promise<void> {
        await this.clickElement(this.addDriverButton);
        await expect(this.addDriverModal).toBeVisible({ timeout: this.defaultTimeout });
    }

    async createDriver(data: {
        name: string;
        surname: string;
        tckn: string;
        phoneNumber: string;
        email: string;
    }): Promise<void> {
        await this.openCreateDriverModal();

        await this.nameInput.click();
        await this.nameInput.type(data.name, { delay: 120 });
        await this.typeText(this.surnameInput, data.surname);
        await this.typeText(this.tcknInput, data.tckn);
        await this.typeText(this.phoneNumberInput, data.phoneNumber);
        await this.typeText(this.emailInput, data.email);
        await this.clickElement(this.submitCreateButton);
        await expect(this.addDriverModal).toBeHidden({ timeout: this.defaultTimeout });
        await this.stabilize();
    }

    async searchDriver(query: string): Promise<void> {
        await this.waitForElement(this.searchInput);
        await this.searchInput.fill("");
        await this.searchInput.type(query, { delay: 80 });
        await this.page.keyboard.press("Enter").catch(() => { });
        await this.stabilize();
    }

    async expectDriverTableVisible(fullName: string): Promise<void> {
        const table = this.page.getByRole("table").filter({ hasText: fullName }).first();
        await expect(table).toBeVisible({ timeout: this.defaultTimeout });
    }

    async clickDriverTable(fullName: string): Promise<void> {
        const table = this.page.getByRole("table").filter({ hasText: fullName }).first();
        await expect(table).toBeVisible({ timeout: this.defaultTimeout });
        await table.click();
        await this.stabilize();
    }
}