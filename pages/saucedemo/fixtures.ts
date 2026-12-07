import { test as base } from '@playwright/test';
import { CartPage } from './CartPage';
import { CheckoutCompletePage } from './CheckoutCompletePage';
import { CheckoutInfoPage } from './CheckoutInfoPage';
import { CheckoutOverviewPage } from './CheckoutOverviewPage';
import { InventoryPage } from './InventoryPage';
import { LoginPage } from './LoginPage';

interface Pages {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  infoPage: CheckoutInfoPage;
  overviewPage: CheckoutOverviewPage;
  completePage: CheckoutCompletePage;
}

/** Page objects only. Tests decide when to log in and navigate. */
export const test = base.extend<Pages>({
  // This site marks elements with data-test, not Playwright's default data-testid.
  testIdAttribute: async ({}, use) => use('data-test'),

  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  infoPage: async ({ page }, use) => use(new CheckoutInfoPage(page)),
  overviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  completePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),
});

export { expect } from '@playwright/test';
