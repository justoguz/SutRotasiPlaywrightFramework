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
    await this.stabilize();
  }

  async waitForElement(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible({ timeout: this.defaultTimeout });
  }

  async clickElement(locator: Locator, postClickDelayMs = 500): Promise<void> {
    await this.waitForElement(locator);
    await locator.click();
    await this.page.waitForLoadState("domcontentloaded").catch(() => {});
    await this.page.waitForTimeout(postClickDelayMs);
  }

  async typeText(
    locator: Locator | string,
    text: string,
    delay: number = 50
  ): Promise<void> {
    const element =
      typeof locator === "string" ? this.page.locator(locator) : locator;

    await this.waitForElement(element);
    await element.fill("");
    await element.type(text, { delay });
  }

  async pressKey(locator: Locator, key: string): Promise<void> {
    await this.waitForElement(locator);
    await locator.press(key);
  }

  async stabilize(): Promise<void> {
    await this.page.waitForLoadState("domcontentloaded");
  }
}
