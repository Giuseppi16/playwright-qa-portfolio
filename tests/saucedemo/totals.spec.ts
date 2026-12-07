import { CUSTOMER, MESSAGES, PRODUCTS } from '../../data/saucedemo';
import { expect, test } from '../../pages/saucedemo/fixtures';
import { sum } from '../../utils/money';
import { sorted } from '../../utils/arrays';

// Expected amounts are computed from the prices shown on the product list,
// so the tests never hard-code a price.
const CHOSEN = [PRODUCTS.backpack, PRODUCTS.bikeLight, PRODUCTS.boltTShirt];

test.describe('Order totals with several products', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.signInAsStandardUser();
    await inventoryPage.addToCart(...CHOSEN);
    await inventoryPage.header.openCart();
  });

  test('SD-26 item total equals the sum of the price tags', async ({
    inventoryPage,
    cartPage,
    infoPage,
    overviewPage,
  }) => {
    const prices = await Promise.all(CHOSEN.map((name) => inventoryPage.priceOf(name)));
    await cartPage.checkout();
    await infoPage.fill(CUSTOMER);
    await infoPage.continue();

    await expect(overviewPage.items.rows).toHaveCount(CHOSEN.length);
    expect(await overviewPage.subtotal()).toBe(sum(prices));
  });

  test('SD-27 final total equals item total plus tax', async ({
    cartPage,
    infoPage,
    overviewPage,
  }) => {
    await cartPage.checkout();
    await infoPage.fill(CUSTOMER);
    await infoPage.continue();

    await expect(overviewPage.items.rows).toHaveCount(CHOSEN.length);
    expect(await overviewPage.total()).toBe((await overviewPage.subtotal()) + (await overviewPage.tax()));
  });

  test('SD-28 overview lists the same products and prices as the cart', async ({
    cartPage,
    infoPage,
    overviewPage,
  }) => {
    await expect(cartPage.items.rows).toHaveCount(CHOSEN.length);
    const cartNames = sorted(await cartPage.items.names());
    const cartPrices = await Promise.all(CHOSEN.map((name) => cartPage.items.priceOf(name)));
    await cartPage.checkout();
    await infoPage.fill(CUSTOMER);
    await infoPage.continue();

    await expect(overviewPage.items.rows).toHaveCount(CHOSEN.length);
    expect(sorted(await overviewPage.items.names())).toEqual(cartNames);
    const overviewPrices = await Promise.all(CHOSEN.map((name) => overviewPage.items.priceOf(name)));
    expect(overviewPrices).toEqual(cartPrices);
  });

  test('SD-29 item total drops after a product is removed from the cart', async ({
    inventoryPage,
    cartPage,
    infoPage,
    overviewPage,
  }) => {
    const remaining = [PRODUCTS.backpack, PRODUCTS.boltTShirt];
    const prices = await Promise.all(remaining.map((name) => inventoryPage.priceOf(name)));
    await cartPage.remove(PRODUCTS.bikeLight);
    await expect(cartPage.items.rows).toHaveCount(remaining.length);
    await cartPage.checkout();
    await infoPage.fill(CUSTOMER);
    await infoPage.continue();

    await expect(overviewPage.items.rows).toHaveCount(remaining.length);
    expect(await overviewPage.subtotal()).toBe(sum(prices));
  });

  test('SD-30 completes an order with several products', async ({
    inventoryPage,
    cartPage,
    infoPage,
    overviewPage,
    completePage,
  }) => {
    await cartPage.checkout();
    await infoPage.fill(CUSTOMER);
    await infoPage.continue();
    await overviewPage.finish();

    await expect(completePage.header).toHaveText(MESSAGES.orderComplete);
    await expect(inventoryPage.header.cartBadge).toBeHidden();
  });
});
