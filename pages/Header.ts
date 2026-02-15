import { Locator, Page } from '@playwright/test';

export class Header {
  private readonly page: Page;
  private readonly nav: Locator;
  readonly logoutControl: Locator;
  readonly loginControl: Locator;
  readonly registerControl: Locator;
  readonly accountControl: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = page.getByRole('navigation').first();
    this.logoutControl = this.nav.locator('a,button', { hasText: /logout|sign out/i });
    this.loginControl = this.nav.locator('a,button', { hasText: /login|sign in/i });
    this.registerControl = this.nav.locator('a,button', { hasText: /register|sign up/i });
    this.accountControl = this.nav.locator('a,button', { hasText: /my account|account/i });
  }

  async isLoggedIn(): Promise<boolean> {
    if ((await this.logoutControl.count()) > 0 && (await this.logoutControl.first().isVisible())) {
      return true;
    }

    if ((await this.accountControl.count()) > 0 && (await this.accountControl.first().isVisible())) {
      return true;
    }

    const loginCount = await this.loginControl.count();
    if (loginCount === 0) {
      return true;
    }

    return !(await this.loginControl.first().isVisible());
  }

  async waitForLoggedIn(timeout = 5000): Promise<boolean> {
    try {
      await this.nav.waitFor({ state: 'visible', timeout });
    } catch {
      return false;
    }

    try {
      await this.loginControl.first().waitFor({ state: 'hidden', timeout });
      return true;
    } catch {
      try {
        await this.logoutControl.first().waitFor({ state: 'visible', timeout });
        return true;
      } catch {
        try {
          await this.accountControl.first().waitFor({ state: 'visible', timeout });
          return true;
        } catch {
          return false;
        }
      }
    }
  }
}
