import { Locator, Page } from "@playwright/test";
import LoginPage from "./loginPage";

export default class DriversPage extends LoginPage {
    readonly driversMenu: Locator;
    readonly addDriverButton: Locator;
    readonly createDriverModal: Locator;

    constructor(page: Page) {
        super(page);
        this.driversMenu = page.locator('a[href="/drivers"]');
        this.addDriverButton = page.locator('button:has-text("Araç Sürücüsü Oluştur")');
        this.createDriverModal = page.locator('#addDriverModal');
    }
}