import { Page } from '@playwright/test';

export async function fillFieldByLabel(
  page: Page,
  label: RegExp,
  value: string
): Promise<boolean> {
  const locator = page.getByLabel(label);
  if ((await locator.count()) === 0) {
    return false;
  }

  const field = locator.first();
  const tagName = await field.evaluate((el) => el.tagName.toLowerCase());

  if (tagName === 'select') {
    const normalized = value.toLowerCase();
    try {
      await field.selectOption({ label: value });
    } catch {
      try {
        await field.selectOption({ value });
      } catch {
        const options = await field.locator('option').allTextContents();
        const match =
          options.find((option) => option.toLowerCase() === normalized) ??
          options.find((option) => option.toLowerCase().includes(normalized)) ??
          options.find((option) => normalized.includes(option.toLowerCase()));

        if (match) {
          await field.selectOption({ label: match });
        } else if (options.length > 1) {
          await field.selectOption({ index: 1 });
        }
      }
    }
  } else {
    await field.fill(value);
  }

  return true;
}
