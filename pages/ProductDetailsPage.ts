import { Locator, Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator('[data-test="add-to-cart"], #btn-add-to-cart');
  }

  async getName(): Promise<string> {
    const nameLocator = this.page.locator('[data-testid="product-name"], [data-test="product-name"], h1');
    if ((await nameLocator.count()) > 0) {
      await nameLocator.first().waitFor({ state: 'visible' });
      return (await nameLocator.first().innerText()).replace(/\s+/g, ' ').trim();
    }
    return '';
  }

  async getPrice(): Promise<string> {
    const priceLocator = this.page.locator(
      '[data-test="unit-price"], [data-testid="product-price"], [data-test="product-price"], .price'
    );
    if ((await priceLocator.count()) > 0) {
      return (await priceLocator.first().innerText()).replace(/\s+/g, ' ').trim();
    }
    return '';
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
