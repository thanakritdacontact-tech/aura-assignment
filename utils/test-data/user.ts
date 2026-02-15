export type User = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  birthDate: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
};

export function buildUser(overrides: Partial<User> = {}): User {
  const unique = Date.now();

  const base: User = {
    firstName: 'QA',
    lastName: 'Automation',
    email: `qa+${unique}@example.com`,
    password: `P@ssw0rd!${unique}`,
    birthDate: '1990-01-01',
    address: '123 Test Street',
    city: 'Testville',
    state: 'CA',
    postalCode: '94105',
    country: 'United States',
    phone: '4155550100'
  };

  return { ...base, ...overrides };
}
