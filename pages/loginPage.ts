import { Page, Locator, expect } from "@playwright/test";
import BasePage from "./basePage";

export default class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole("button", { name: /^giriş yap$/i });
  }

  async open(url: string): Promise<void> {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: this.defaultTimeout,
    });
  }

  async login(username: string, password: string): Promise<void> {
    await this.waitForElement(this.usernameInput);
    await this.typeText(this.usernameInput, username);

    await this.waitForElement(this.passwordInput);
    await this.typeText(this.passwordInput, password);

    await this.waitForElement(this.loginButton);
    await this.clickElement(this.loginButton);

    await expect(this.usernameInput).toHaveCount(0, {
      timeout: this.defaultTimeout,
    });

    await this.stabilize();
  }

    private static escape(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
