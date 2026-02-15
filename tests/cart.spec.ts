import { test, expect } from '../fixtures/test-fixtures';
import { getBaseUrl, getCredentials } from '../utils/helpers/env';
import { loginOrRegister } from '../utils/helpers/auth';

test('Browse and add to cart verifies contents', async ({
  page,
  productsPage,
  productDetailsPage,
  cartPage
}) => {
  const baseUrl = getBaseUrl();

  await loginOrRegister(page, baseUrl, getCredentials());

  await productsPage.goto(baseUrl);
  const card = await productsPage.firstProductCard();
  const summary = await productsPage.getProductSummary(card);

  await productsPage.openProductFromCard(card);

  const detailName = await productDetailsPage.getName();
  const detailPrice = await productDetailsPage.getPrice();

  const expectedName = detailName || summary.name;
  const expectedPrice = detailPrice || summary.price;

  if (!expectedName) {
    throw new Error('Unable to determine product name for cart assertion.');
  }

  await productDetailsPage.addToCart();
  const cartNav = page.locator('[data-test="nav-cart"]');
  await expect(cartNav).toBeVisible();
  await cartNav.click();

  await expect(cartPage.itemName(expectedName)).toBeVisible();

  if (expectedPrice) {
    await expect(cartPage.itemPrice(expectedPrice)).toBeVisible();
  }

  const quantityInput = cartPage.getQuantityInput();
  if ((await quantityInput.count()) > 0) {
    await expect(quantityInput).toHaveValue(/1/);
  }
});
