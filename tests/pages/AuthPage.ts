import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AuthPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private async locator(selector: string): Promise<Locator> {
    const storeFrame = await this.getStoreFrameLocator();
    if (storeFrame) {
      return storeFrame.locator(selector);
    }
    return this.page.locator(selector);
  }

  async openLoginForm() {
    const start = this.page.locator('a:has-text("Start now"), button:has-text("Start now")');
    if (await start.count() > 0) {
      await start.first().click();
      await this.page.waitForTimeout(1500);
    }
    const btn = await this.locator('text=Sign in, text=Log in, text=Login');
    await btn.first().click({ force: true });
    await expect(await this.locator('form[action*="login"], text=Register')).toBeVisible({ timeout: 15000 }).catch(() => {});
  }

  async registerAccount(email: string, password: string) {
    const createLink = await this.locator('text=Create account, text=Register');
    if (await createLink.count() > 0) {
      await createLink.first().click();
    }
    await (await this.locator('input[name="firstname"], input[name="First name"]')).first().fill('Test');
    await (await this.locator('input[name="lastname"], input[name="Last name"]')).first().fill('User');
    await (await this.locator('input[name="email"], input[type="email"]')).first().fill(email);
    await (await this.locator('input[name="password"] , input[type="password"]')).first().fill(password);
    await (await this.locator('button:has-text("Create account"), button:has-text("Register")')).first().click();
    await this.page.waitForTimeout(3000);
  }

  async login(email: string, password: string) {
    await (await this.locator('input[name="email"], input[type="email"]')).first().fill(email);
    await (await this.locator('input[name="password"], input[type="password"]')).first().fill(password);
    await (await this.locator('button:has-text("Sign in"), button:has-text("Login")')).first().click();
    await this.page.waitForTimeout(2500);
  }

  async verifyLoginSuccess() {
    await expect(await this.locator('text=My account, text=My account')).toBeVisible({ timeout: 15000 });
  }
}
