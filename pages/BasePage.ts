import type { Locator, Page } from '@playwright/test';

// Shared page actions. Every page class extends this. Add generic page helpers HERE only.
export class BasePage {
  constructor(public readonly page: Page) {}

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async scrollTo(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }
}
