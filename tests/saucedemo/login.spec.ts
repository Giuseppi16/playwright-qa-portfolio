import { MESSAGES, PASSWORD, USERS } from '../../data/saucedemo';
import { expect, test } from '../../pages/saucedemo/fixtures';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('SD-01 logs in with a valid user', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(USERS.standard, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('SD-02 rejects a wrong password', async ({ loginPage }) => {
    await loginPage.login(USERS.standard, 'wrong_password');

    await expect(loginPage.error).toHaveText(MESSAGES.invalidCredentials);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('SD-03 rejects an unknown user', async ({ loginPage }) => {
    await loginPage.login('unknown_user', PASSWORD);

    await expect(loginPage.error).toHaveText(MESSAGES.invalidCredentials);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('SD-04 requires a username', async ({ loginPage }) => {
    await loginPage.login('', PASSWORD);

    await expect(loginPage.error).toHaveText(MESSAGES.usernameRequired);
  });

  test('SD-05 requires a password', async ({ loginPage }) => {
    await loginPage.login(USERS.standard, '');

    await expect(loginPage.error).toHaveText(MESSAGES.passwordRequired);
  });

  test('SD-06 requires both fields', async ({ loginPage }) => {
    await loginPage.login('', '');

    await expect(loginPage.error).toHaveText(MESSAGES.usernameRequired);
  });

  test('SD-07 blocks the locked-out user', async ({ loginPage }) => {
    await loginPage.login(USERS.lockedOut, PASSWORD);

    await expect(loginPage.error).toHaveText(MESSAGES.lockedOut);
    await expect(loginPage.loginButton).toBeVisible();
  });

  // @assumption: case sensitivity of the username is not specified.
  test('SD-08 treats the username as case sensitive @assumption', async ({ loginPage }) => {
    await loginPage.login(USERS.standard.toUpperCase(), PASSWORD);

    await expect(loginPage.error).toHaveText(MESSAGES.invalidCredentials);
  });
});
