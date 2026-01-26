import { Page, Locator, expect } from "@playwright/test";
import { UserRole } from "../helpers/users";
import { getUserCredentials } from "../helpers/getUserCredentials";
import dotenv from 'dotenv';

dotenv.config();

export class LoginPage {
  private page: Page;
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="login-error"]');
  }

  async loginAs(role: UserRole) {
    const { username, password } = getUserCredentials(role);

    await this.usernameInput.fill(username);
    await expect(this.usernameInput).toHaveValue(username);
    await this.passwordInput.fill(password);
    await expect(this.passwordInput).toHaveValue(password);
    await this.loginButton.click();
    await expect(this.page).toHaveURL(
      `${process.env.BASEURL!}/inventory.html`);
    };

  async loginExpectingError(role: UserRole) {
    const { username, password } = getUserCredentials(role);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.errorMessage).toBeVisible()
    };

    async loginWithoutCredentials() {
      await this.loginButton.click();
      await expect(this.errorMessage).toBeVisible();
    };
};

