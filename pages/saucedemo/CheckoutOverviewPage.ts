import type { Locator, Page } from '@playwright/test';
import { toCents } from '../../utils/money';
import { LineItems } from './components/LineItems';

export class CheckoutOverviewPage {
  readonly items: LineItems;
  readonly title: Locator;
  readonly finishButton: Locator;

  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;

  constructor(page: Page) {
    this.items = new LineItems(page);
    this.title = page.getByTestId('title');
    this.finishButton = page.getByTestId('finish');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
  }

  /** "Item total" in cents. */
  async subtotal(): Promise<number> {
    return toCents(await this.subtotalLabel.innerText());
  }

  async tax(): Promise<number> {
    return toCents(await this.taxLabel.innerText());
  }

  async total(): Promise<number> {
    return toCents(await this.totalLabel.innerText());
  }

  async finish() {
    await this.finishButton.click();
  }
}
