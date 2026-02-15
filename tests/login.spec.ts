import { test, expect } from '../fixtures/test-fixtures';
import { getBaseUrl, getCredentials } from '../utils/helpers/env';
import { loginOrRegister } from '../utils/helpers/auth';

test('Login flow - happy path', async ({ page, header }) => {
  const baseUrl = getBaseUrl();

  await page.context().clearCookies();
  await loginOrRegister(page, baseUrl, getCredentials());

  await expect.poll(async () => header.isLoggedIn()).toBe(true);
});
