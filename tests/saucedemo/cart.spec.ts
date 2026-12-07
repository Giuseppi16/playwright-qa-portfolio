import { PRODUCTS } from '../../data/saucedemo';
import { expect, test } from '../../pages/saucedemo/fixtures';
import { sorted } from '../../utils/arrays';

test.describe('Cart', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.signInAsStandardUser();
  });

  test('SD-13 adds one product', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);

    await expect(inventoryPage.actionButton(PRODUCTS.backpack)).toHaveText('Remove');
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('SD-14 adds several products', async ({ inventoryPage, cartPage }) => {
    const chosen = [PRODUCTS.backpack, PRODUCTS.bikeLight, PRODUCTS.onesie];
    await inventoryPage.addToCart(...chosen);
    await expect(inventoryPage.header.cartBadge).toHaveText('3');

    await inventoryPage.header.openCart();

    await expect.poll(async () => sorted(await cartPage.items.names())).toEqual(sorted(chosen));
  });

  test('SD-15 removes a product from the product list', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack, PRODUCTS.bikeLight);
    await inventoryPage.removeFromCart(PRODUCTS.backpack);

    await expect(inventoryPage.actionButton(PRODUCTS.backpack)).toHaveText('Add to cart');
    await expect(inventoryPage.actionButton(PRODUCTS.bikeLight)).toHaveText('Remove');
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('SD-16 removes one product from the cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack, PRODUCTS.bikeLight, PRODUCTS.onesie);
    await inventoryPage.header.openCart();
    await cartPage.remove(PRODUCTS.bikeLight);

    await expect.poll(async () => sorted(await cartPage.items.names())).toEqual(
      sorted([PRODUCTS.backpack, PRODUCTS.onesie]),
    );
    await expect(cartPage.header.cartBadge).toHaveText('2');
  });

  test('SD-17 removes every product from the cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack, PRODUCTS.bikeLight);
    await inventoryPage.header.openCart();
    await cartPage.remove(PRODUCTS.backpack);
    await cartPage.remove(PRODUCTS.bikeLight);

    await expect(cartPage.items.rows).toHaveCount(0);
    await expect(cartPage.header.cartBadge).toBeHidden();
  });

  test('SD-18 adds every product on the list', async ({ inventoryPage }) => {
    const all = await inventoryPage.names();
    await inventoryPage.addToCart(...all);

    await expect(inventoryPage.header.cartBadge).toHaveText(String(all.length));
  });

  test('SD-19 shows the same prices in the cart as on the list', async ({
    inventoryPage,
    cartPage,
  }) => {
    const chosen = [PRODUCTS.fleeceJacket, PRODUCTS.redTShirt];
    const listPrices = await Promise.all(chosen.map((name) => inventoryPage.priceOf(name)));
    await inventoryPage.addToCart(...chosen);
    await inventoryPage.header.openCart();

    await expect(cartPage.items.rows).toHaveCount(chosen.length);
    const cartPrices = await Promise.all(chosen.map((name) => cartPage.items.priceOf(name)));
    expect(cartPrices).toEqual(listPrices);
  });
});
