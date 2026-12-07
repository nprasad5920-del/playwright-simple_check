// Shared page actions. Every page class extends this. Add generic page helpers HERE only.
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getTitle() {
    return this.page.title();
  }

  async scrollTo(locator) {
    await locator.scrollIntoViewIfNeeded();
  }

  async getText(locator) {
    return (await locator.innerText()).trim();
  }
  
}

module.exports = { BasePage };
