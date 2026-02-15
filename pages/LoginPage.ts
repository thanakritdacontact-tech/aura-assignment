import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('[data-test="email"], input[type="email"]');
    this.passwordInput = page.locator('[data-test="password"], input[type="password"]');
    this.submitButton = page.locator('[data-test="login-submit"], input[type="submit"][value="Login"]');
    this.errorAlert = page.locator('[role="alert"], [data-testid="error"], .alert-danger');
  }

  async goto(baseUrl: string): Promise<void> {
    await this.page.goto(`${baseUrl}/auth/login`);
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
