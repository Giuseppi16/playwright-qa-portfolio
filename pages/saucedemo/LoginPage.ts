import type { Locator, Page } from '@playwright/test';
import { PASSWORD, USERS } from '../../data/saucedemo';

export class LoginPage {
  static readonly URL = 'https://www.saucedemo.com/';

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto(LoginPage.URL);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Opens the site and signs in as the standard user. */
  async signInAsStandardUser() {
    await this.goto();
    await this.login(USERS.standard, PASSWORD);
  }
}
