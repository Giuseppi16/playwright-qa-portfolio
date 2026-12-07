import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly header: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.header = page.getByTestId('complete-header');
    this.backToProductsButton = page.getByTestId('back-to-products');
  }
}
