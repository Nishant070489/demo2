import { Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async enterUserName(nameValue: string) {
    // Robust selector (works regardless of placeholder case)
    const userLogin = this.page.locator("input[name='username']");
    await userLogin.waitFor({ state: "visible", timeout: 10000 });
    await userLogin.fill(nameValue);
  }

  async enterUserPassword(passValue: string) {
    const userPassword = this.page.locator("input[name='password']");
    await userPassword.waitFor({ state: "visible", timeout: 10000 });
    await userPassword.fill(passValue);
  }

  async clickOnLoginButton() {
    await this.page.getByRole("button", { name: "Login" }).click();
  }
}