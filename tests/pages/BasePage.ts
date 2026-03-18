import { Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly baseUrl = 'https://demo.prestashop.com/#/en/front';

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(this.baseUrl, { waitUntil: 'networkidle' });
  }

  async waitForPopoverToClose() {
    await this.page.waitForLoadState('networkidle');
  }

  async clickText(text: string) {
    await this.page.locator(`text=${text}`).first().click();
  }

  async getStoreFrameLocator() {
    const frameSelector = 'iframe#framelive, iframe[name="framelive"], iframe[src*="demo.prestashop.com/en/"]';
    if (await this.page.locator(frameSelector).count() > 0) {
      return this.page.frameLocator(frameSelector).first();
    }
    if (await this.page.locator('iframe').count() > 0) {
      return this.page.frameLocator('iframe').first();
    }
    return null;
  }
}
