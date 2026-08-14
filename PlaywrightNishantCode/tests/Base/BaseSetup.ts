import { expect, test, Browser, BrowserContext, Page } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { Test_Configu } from "../Config/test-config";

export class BaseSetup {
  protected page!: Page;
  private context!: BrowserContext;

  register(): void {
    const self = this;

    test.beforeAll(async ({ browser }: { browser: Browser }) => {
      await self.beforeAll(browser);
    });

    test.beforeEach(async () => {
      await self.beforeEach();
    });

    test.afterEach(async () => {
      await self.afterEach();
    });

    test.afterAll(async () => {
      await self.afterAll();
    });

    this.defineTests();
  }

  async beforeAll(browser: Browser): Promise<void> {
    this.context = await browser.newContext();
    this.page = await this.context.newPage();

    // 1. Navigate to Base URL
    await this.page.goto(Test_Configu.baseURL);
    await this.page.waitForLoadState("domcontentloaded");

    // 2. Check if already on Dashboard
    if (this.page.url().includes("dashboard")) {
      console.log("Already logged in. Skipping UI login.");
      return;
    }

    const usernameInput = this.page.locator("input[name='username']");

    // 3. Perform login only if on Login Page
    if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      const loginPage = new LoginPage(this.page);

      await loginPage.enterUserName(Test_Configu.username);
      await expect(usernameInput).toHaveValue(Test_Configu.username);

      await loginPage.enterUserPassword(Test_Configu.password);
      await expect(
        this.page.locator("input[name='password']")
      ).toHaveValue(Test_Configu.password);

      await expect(
        this.page.getByRole("button", { name: "Login" })
      ).toBeVisible();

      await loginPage.clickOnLoginButton();

      await this.page.waitForURL(/.*dashboard/i, { timeout: 15000 }).catch(() => {
        console.log("Dashboard navigation wait completed.");
      });
    }
  }

  async beforeEach(): Promise<void> {
    console.log("----- Before Each Test Case -----");
  }

  async afterEach(): Promise<void> {
    console.log("----- After Each Test Case -----");

    await this.page.waitForLoadState("domcontentloaded");

    const testInfo = test.info();

    // Native Playwright screenshot attachment
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await this.page.screenshot({
        fullPage: true,
      });

      await testInfo.attach(`FAILED - ${testInfo.title}`, {
        body: screenshot,
        contentType: "image/png",
      });
    }
  }

  async afterAll(): Promise<void> {
    if (this.context) {
      await this.context.close();
    }
  }

  defineTests(): void {}
}