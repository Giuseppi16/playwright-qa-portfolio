import { MESSAGES, PRODUCTS } from '../../data/saucedemo';
import { expect, test } from '../../pages/saucedemo/fixtures';

test.describe('Logout and access control', () => {
  test('SD-09 logs out from the side menu', async ({ loginPage, inventoryPage }) => {
    await loginPage.signInAsStandardUser();
    await inventoryPage.header.logout();

    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.usernameInput).toHaveValue('');
  });

  test('SD-10 blocks the inventory URL when not logged in', async ({ loginPage, inventoryPage }) => {
    await inventoryPage.goto();

    await expect(loginPage.error).toHaveText(MESSAGES.loginRequired);
    await expect(inventoryPage.items).toHaveCount(0);
  });

  test('SD-11 hides the inventory when going back after logout', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.signInAsStandardUser();
    await inventoryPage.header.logout();
    await page.goBack();

    await expect(loginPage.loginButton).toBeVisible();
    await expect(inventoryPage.items).toHaveCount(0);
  });

  // @assumption: the site does not say whether the cart should survive a logout.
  test('SD-12 keeps the cart after logout and login @assumption', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.signInAsStandardUser();
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.logout();
    await loginPage.signInAsStandardUser();

    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await expect(inventoryPage.actionButton(PRODUCTS.backpack)).toHaveText('Remove');
  });
});
