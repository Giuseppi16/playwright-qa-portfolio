import type { Locator, Page } from '@playwright/test';
import { toCents } from '../../../utils/money';

/** The product rows shared by the cart page and the checkout overview. */
export class LineItems {
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.getByTestId('inventory-item');
  }

  row(name: string): Locator {
    return this.rows.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(name, { exact: true }),
    });
  }

  names(): Promise<string[]> {
    return this.rows.getByTestId('inventory-item-name').allInnerTexts();
  }

  async priceOf(name: string): Promise<number> {
    return toCents(await this.row(name).getByTestId('inventory-item-price').innerText());
  }

  async prices(): Promise<number[]> {
    const texts = await this.rows.getByTestId('inventory-item-price').allInnerTexts();
    return texts.map(toCents);
  }
}
