import { CUSTOMER, MESSAGES, PRODUCTS } from '../../data/saucedemo';
import { expect, test } from '../../pages/saucedemo/fixtures';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.signInAsStandardUser();
  });

  test('SD-20 buys one product', async ({
    inventoryPage,
    cartPage,
    infoPage,
    overviewPage,
    completePage,
  }) => {
    const price = await inventoryPage.priceOf(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await infoPage.fill(CUSTOMER);
    await infoPage.continue();

    expect(await overviewPage.subtotal()).toBe(price);

    await overviewPage.finish();

    await expect(completePage.header).toHaveText(MESSAGES.orderComplete);
    await expect(completePage.header).toBeVisible();
    await expect(inventoryPage.header.cartBadge).toBeHidden();
  });

  test.describe('required customer fields', () => {
    test.beforeEach(async ({ inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(PRODUCTS.backpack);
      await inventoryPage.header.openCart();
      await cartPage.checkout();
    });

    test('SD-21 requires a first name', async ({ infoPage }) => {
      await infoPage.fill({ ...CUSTOMER, firstName: '' });
      await infoPage.continue();

      await expect(infoPage.error).toHaveText(MESSAGES.firstNameRequired);
      await expect(infoPage.title).toHaveText('Checkout: Your Information');
    });

    test('SD-22 requires a last name', async ({ infoPage }) => {
      await infoPage.fill({ ...CUSTOMER, lastName: '' });
      await infoPage.continue();

      await expect(infoPage.error).toHaveText(MESSAGES.lastNameRequired);
      await expect(infoPage.title).toHaveText('Checkout: Your Information');
    });

    test('SD-23 requires a postal code', async ({ infoPage }) => {
      await infoPage.fill({ ...CUSTOMER, postalCode: '' });
      await infoPage.continue();

      await expect(infoPage.error).toHaveText(MESSAGES.postalCodeRequired);
      await expect(infoPage.title).toHaveText('Checkout: Your Information');
    });

    test('SD-24 cancel returns to the cart with items kept', async ({ infoPage, cartPage }) => {
      await infoPage.cancel();

      await expect(cartPage.title).toHaveText('Your Cart');
      await expect(cartPage.items.rows).toHaveCount(1);
      await expect(cartPage.items.row(PRODUCTS.backpack)).toBeVisible();
    });
  });

  // @assumption: the site does not say whether an empty cart may be checked out.
  test('SD-25 lets an empty cart start checkout @assumption', async ({
    inventoryPage,
    cartPage,
    infoPage,
  }) => {
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    await expect(infoPage.title).toHaveText('Checkout: Your Information');
  });
});
