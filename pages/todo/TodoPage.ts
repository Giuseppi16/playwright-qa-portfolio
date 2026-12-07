import type { Locator, Page } from '@playwright/test';

// The spec calls the third tab "Done"; the site labels it "Completed".
export type Tab = 'All' | 'Active' | 'Completed';

/** Locators and actions only. Assertions belong in the spec files. */
export class TodoPage {
  static readonly URL = 'https://demo.playwright.dev/todomvc/#/';

  readonly input: Locator;
  readonly items: Locator;
  readonly titles: Locator;
  readonly count: Locator;

  constructor(readonly page: Page) {
    this.input = page.getByPlaceholder('What needs to be done?');
    this.items = page.getByTestId('todo-item');
    this.titles = page.getByTestId('todo-title');
    this.count = page.getByTestId('todo-count');
  }

  async goto() {
    await this.page.goto(TodoPage.URL);
  }

  async add(...texts: string[]) {
    for (const text of texts) {
      await this.input.fill(text);
      await this.input.press('Enter');
    }
  }

  /** Matches the whole title, so "Task 1" does not also match "Task 10". */
  item(text: string): Locator {
    return this.items.filter({ has: this.page.getByText(text, { exact: true }) });
  }

  checkbox(text: string): Locator {
    return this.item(text).getByRole('checkbox');
  }

  deleteButton(text: string): Locator {
    return this.item(text).getByRole('button', { name: 'Delete' });
  }

  async complete(text: string) {
    await this.checkbox(text).check();
  }

  async uncomplete(text: string) {
    await this.checkbox(text).uncheck();
  }

  async delete(text: string) {
    await this.item(text).hover();
    await this.deleteButton(text).click();
  }

  tab(name: Tab): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async openTab(name: Tab) {
    await this.tab(name).click();
  }
}
