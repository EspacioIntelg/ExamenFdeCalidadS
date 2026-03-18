import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open() {
    await super.open();
    await this.page.waitForLoadState('networkidle');
    const startBtn = this.page.locator('a:has-text("Start now"), a:has-text("Explore back office"), button:has-text("Start now")');
    if (await startBtn.count() > 0) {
      await startBtn.first().click();
      await this.page.waitForTimeout(2000);
    }
    await this.page.waitForTimeout(800);
  }

  private async locator(selector: string): Promise<Locator> {
    const storeFrame = await this.getStoreFrameLocator();
    if (storeFrame) {
      return storeFrame.locator(selector);
    }
    return this.page.locator(selector);
  }

  async closeDemoBannerIfPresent() {
    const closeBtn = this.page.locator('button[aria-label="Close"]');
    if (await closeBtn.count() > 0) {
      await closeBtn.first().click();
    }
  }

  async changeLanguage(language: 'English' | 'Spanish' | 'French' | 'German' = 'English') {
    const dropDown = await this.locator('button[aria-label="Choose another language"], button[aria-label="Language"]');
    if (await dropDown.count()) {
      await dropDown.first().click();
      await (await this.locator(`text=${language}`)).first().click();
      await this.page.waitForLoadState('networkidle');
    }
  }

  async goToCategory(category: string, subcategory?: string) {
    await (await this.locator(`text=${category}`)).first().click();
    if (subcategory) {
      await (await this.locator(`text=${subcategory}`)).first().click();
    }
    await this.page.waitForLoadState('networkidle');
  }

  async searchProduct(term: string) {
    const searchBox = await this.locator('input[type="search"], input[name="s"]');
    if (await searchBox.count() > 0) {
      await searchBox.first().fill(term);
      await this.page.keyboard.press('Enter');
      await this.page.waitForLoadState('networkidle');
      return;
    }
    const altSearch = await this.locator('input[placeholder*="Search"], input[placeholder*="Buscar"]');
    if (await altSearch.count() > 0) {
      await altSearch.first().fill(term);
      await this.page.keyboard.press('Enter');
      await this.page.waitForLoadState('networkidle');
      return;
    }
    throw new Error('Search box no encontrado');
  }

  async selectSearchResultByIndex(index: number) {
    const products = await this.locator('article, .product-miniature, .product-list-item');
    const count = await products.count();
    const useIndex = Math.max(0, Math.min(index - 1, count - 1));
    await products.nth(useIndex).click();
    await this.page.waitForLoadState('networkidle');
  }

  async addItemToCart(quantity = 1) {
    const qtyInput = await this.locator('input[type="number"], input[name*="qty"], input[name*="quantity"]');
    if (await qtyInput.count() > 0) {
      await qtyInput.first().fill(String(quantity));
    }
    const addToCartButton = await this.locator('button:has-text("Add to cart"), button:has-text("Add to bag"), button:has-text("Add to cart")');
    if (await addToCartButton.count() > 0) {
      await addToCartButton.first().click();
      await this.page.waitForTimeout(1500);
    }
  }

  async goToCartAndCheckout() {
    const cartLink = await this.locator('a:has-text("Cart"), button:has-text("Cart"), a[title="Cart"]');
    if (await cartLink.count() > 0) {
      await cartLink.first().click();
      await this.page.waitForLoadState('networkidle');
    }
    const checkout = await this.locator('text=Proceed to checkout, button:has-text("Checkout"), text=checkout');
    if (await checkout.count() > 0) {
      await checkout.first().click().catch(() => {});
      await this.page.waitForTimeout(1000);
    }
  }

  async purchaseCurrentItem() {
    await this.addItemToCart(1);
    await this.goToCartAndCheckout();
  }
}
