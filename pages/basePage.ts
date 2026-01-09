import { Page, Locator, expect } from "@playwright/test";

export default class BasePage {
  readonly page: Page;
  readonly defaultTimeout: number;

  constructor(page: Page, defaultTimeout = 10_000) {
    this.page = page;
    this.defaultTimeout = defaultTimeout;
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: this.defaultTimeout,
    });
  }

  async waitForElement(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible({ timeout: this.defaultTimeout });
  }

  async clickElement(locator: Locator): Promise<void> {
    await this.waitForElement(locator);
    await locator.click();
  }

  async typeText(
    locator: Locator,
    text: string,
    delay = 0
  ): Promise<void> {
    await this.waitForElement(locator);
    await locator.fill("");
    await locator.type(text, { delay });
  }

  async pressKey(locator: Locator, key: string): Promise<void> {
    await this.waitForElement(locator);
    await locator.press(key);
  }

  async stabilize(): Promise<void> {
    await this.page.waitForLoadState("domcontentloaded");
  }
  
}
