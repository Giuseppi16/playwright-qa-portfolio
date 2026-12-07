import type { Locator, Page } from '@playwright/test';
import { toCents } from '../../utils/money';
import { AppHeader } from './components/AppHeader';

export class InventoryPage {
  static readonly URL = 'https://www.saucedemo.com/inventory.html';

  readonly header: AppHeader;
  readonly title: Locator;
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.header = new AppHeader(page);
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
  }

  async goto() {
    await this.page.goto(InventoryPage.URL);
  }

  item(name: string): Locator {
    return this.items.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(name, { exact: true }),
    });
  }

  /** The Add to cart / Remove button of one product. */
  actionButton(name: string): Locator {
    return this.item(name).getByRole('button', { name: /^(Add to cart|Remove)$/ });
  }

  async addToCart(...names: string[]) {
    for (const name of names) {
      await this.actionButton(name).click();
    }
  }

  async removeFromCart(name: string) {
    await this.actionButton(name).click();
  }

  async names(): Promise<string[]> {
    await this.items.first().waitFor();
    return this.items.getByTestId('inventory-item-name').allInnerTexts();
  }

  async priceOf(name: string): Promise<number> {
    return toCents(await this.item(name).getByTestId('inventory-item-price').innerText());
  }
}
