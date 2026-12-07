import type { Locator, Page } from '@playwright/test';
import { AppHeader } from './components/AppHeader';
import { LineItems } from './components/LineItems';

export class CartPage {
  readonly header: AppHeader;
  readonly items: LineItems;
  readonly title: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.header = new AppHeader(page);
    this.items = new LineItems(page);
    this.title = page.getByTestId('title');
    this.checkoutButton = page.getByTestId('checkout');
  }

  removeButton(name: string): Locator {
    return this.items.row(name).getByRole('button', { name: 'Remove' });
  }

  async remove(name: string) {
    await this.removeButton(name).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
