import { Locator, Page } from '@playwright/test';
import { fillFieldByLabel } from '../utils/helpers/form';
import { User } from '../utils/test-data/user';

export class RegisterPage {
  readonly page: Page;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.submitButton = page.getByRole('button', { name: /register|sign up|create account/i });
  }

  async goto(baseUrl: string): Promise<void> {
    await this.page.goto(`${baseUrl}/auth/register`);
  }

  async register(user: User): Promise<void> {
    await fillFieldByLabel(this.page, /first name/i, user.firstName);
    await fillFieldByLabel(this.page, /last name/i, user.lastName);
    await fillFieldByLabel(this.page, /date of birth|birth/i, user.birthDate);
    await fillFieldByLabel(this.page, /address|street/i, user.address);
    await fillFieldByLabel(this.page, /postal code|postcode|zip/i, user.postalCode);
    await fillFieldByLabel(this.page, /city/i, user.city);
    await fillFieldByLabel(this.page, /state/i, user.state);
    await fillFieldByLabel(this.page, /country/i, user.country);
    await fillFieldByLabel(this.page, /phone/i, user.phone);
    await fillFieldByLabel(this.page, /email/i, user.email);
    await fillFieldByLabel(this.page, /password/i, user.password);
    await fillFieldByLabel(this.page, /confirm password|repeat password/i, user.password);

    await this.submitButton.click();
    await this.page.getByRole('heading', { name: /login/i }).waitFor({ timeout: 15000 });
  }
}
