import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartContainer = page.locator('app-cart, table');
  }

  async goto(baseUrl: string): Promise<void> {
    await this.page.goto(`${baseUrl}/checkout`);
  }

  itemName(name: string): Locator {
    return this.cartContainer.locator('[data-test="product-title"]').filter({ hasText: name });
  }

  itemPrice(price: string): Locator {
    return this.cartContainer.locator('[data-test="product-price"]').filter({ hasText: price });
  }

  getQuantityInput(): Locator {
    return this.cartContainer.locator('[data-test="product-quantity"]').first();
  }
}
