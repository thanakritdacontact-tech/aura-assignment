import { Locator, Page } from '@playwright/test';

export type ProductSummary = {
  name: string;
  price: string;
};

export class ProductsPage {
  readonly page: Page;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('a.card[data-test^="product-"]');
  }

  async goto(baseUrl: string): Promise<void> {
    await this.page.goto(`${baseUrl}/`);
    await this.page.locator('[data-test="search-query"]').waitFor({ state: 'visible' });
  }

  async firstProductCard(): Promise<Locator> {
    await this.productCards.first().waitFor({ state: 'visible' });
    return this.productCards.first();
  }

  async getProductSummary(card: Locator): Promise<ProductSummary> {
    const nameLocator = card.locator(
      '[data-testid="product-name"], [data-test="product-name"], .card-title, h3, h5'
    );
    const priceLocator = card.locator(
      '[data-testid="product-price"], [data-test="product-price"], .price, .card-text'
    );

    const name = (await this.getBestText(nameLocator, card.getByRole('link'))).trim();
    const price = (await this.getBestText(priceLocator, card)).trim();

    return { name, price };
  }

  async openProductFromCard(card: Locator): Promise<void> {
    await card.click();
  }

  private async getBestText(primary: Locator, fallback: Locator): Promise<string> {
    if ((await primary.count()) > 0) {
      return this.normalizeText(await primary.first().innerText());
    }
    return this.normalizeText(await fallback.first().innerText());
  }

  private normalizeText(value: string): string {
    return value.replace(/\s+/g, ' ').trim();
  }
}
