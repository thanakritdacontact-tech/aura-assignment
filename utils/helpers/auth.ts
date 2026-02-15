import { Page } from '@playwright/test';
import { Header } from '../../pages/Header';
import { LoginPage } from '../../pages/LoginPage';
import { RegisterPage } from '../../pages/RegisterPage';
import { buildUser, User } from '../test-data/user';

export type Credentials = { email?: string; password?: string };

export async function loginOrRegister(
  page: Page,
  baseUrl: string,
  creds?: Credentials
): Promise<User | null> {
  const header = new Header(page);

  const email = creds?.email;
  const password = creds?.password;

  if (email && password) {
    const loginPage = new LoginPage(page);
    await loginPage.goto(baseUrl);
    await loginPage.login(email, password);

    if (await header.waitForLoggedIn(5000)) {
      return null;
    }
  }

  const user = buildUser();
  const registerPage = new RegisterPage(page);
  await registerPage.goto(baseUrl);
  await registerPage.register(user);

  const loginPage = new LoginPage(page);
  await loginPage.goto(baseUrl);
  await loginPage.login(user.email, user.password);
  const loggedIn = await header.waitForLoggedIn(10000);
  if (!loggedIn) {
    throw new Error('Login did not complete successfully after registration.');
  }

  return user;
}
