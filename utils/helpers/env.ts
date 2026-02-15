const DEFAULT_BASE_URL = 'https://practicesoftwaretesting.com';
const DEFAULT_USER_EMAIL = 'customer@practicesoftwaretesting.com';
const DEFAULT_USER_PASSWORD = 'welcome01';

export function getBaseUrl(): string {
  const raw = process.env.BASE_URL || DEFAULT_BASE_URL;
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}

export function getCredentials(): { email: string; password: string } {
  return {
    email: process.env.USER_EMAIL ?? DEFAULT_USER_EMAIL,
    password: process.env.USER_PASSWORD ?? DEFAULT_USER_PASSWORD
  };
}
