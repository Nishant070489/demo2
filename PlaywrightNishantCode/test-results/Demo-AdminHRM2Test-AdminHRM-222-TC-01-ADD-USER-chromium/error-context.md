# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo\AdminHRM2Test.spec.ts >> AdminHRM_222 >> TC-01 | ADD USER
- Location: tests\Demo\AdminHRM2Test.spec.ts:17:17

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for locator('//span[text()=\'Admin\']') to be visible

```

```
Error: page.waitForLoadState: Target page, context or browser has been closed
```

# Test source

```ts
  1   | import { expect, test, Browser, BrowserContext, Page } from "@playwright/test";
  2   | import { LoginPage } from "../Pages/LoginPage";
  3   | import { Test_Configu } from "../Config/test-config";
  4   | 
  5   | export class BaseSetup {
  6   |   protected page!: Page;
  7   |   private context!: BrowserContext;
  8   | 
  9   |   register(): void {
  10  |     const self = this;
  11  | 
  12  |     test.beforeAll(async ({ browser }: { browser: Browser }) => {
  13  |       await self.beforeAll(browser);
  14  |     });
  15  | 
  16  |     test.beforeEach(async () => {
  17  |       await self.beforeEach();
  18  |     });
  19  | 
  20  |     test.afterEach(async () => {
  21  |       await self.afterEach();
  22  |     });
  23  | 
  24  |     test.afterAll(async () => {
  25  |       await self.afterAll();
  26  |     });
  27  | 
  28  |     this.defineTests();
  29  |   }
  30  | 
  31  |   async beforeAll(browser: Browser): Promise<void> {
  32  |     this.context = await browser.newContext();
  33  |     this.page = await this.context.newPage();
  34  | 
  35  |     // 1. Navigate to Base URL
  36  |     await this.page.goto(Test_Configu.baseURL);
  37  |     await this.page.waitForLoadState("domcontentloaded");
  38  | 
  39  |     // 2. Check if already on Dashboard
  40  |     if (this.page.url().includes("dashboard")) {
  41  |       console.log("Already logged in. Skipping UI login.");
  42  |       return;
  43  |     }
  44  | 
  45  |     const usernameInput = this.page.locator("input[name='username']");
  46  | 
  47  |     // 3. Perform login only if on Login Page
  48  |     if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
  49  |       const loginPage = new LoginPage(this.page);
  50  | 
  51  |       await loginPage.enterUserName(Test_Configu.username);
  52  |       await expect(usernameInput).toHaveValue(Test_Configu.username);
  53  | 
  54  |       await loginPage.enterUserPassword(Test_Configu.password);
  55  |       await expect(
  56  |         this.page.locator("input[name='password']")
  57  |       ).toHaveValue(Test_Configu.password);
  58  | 
  59  |       await expect(
  60  |         this.page.getByRole("button", { name: "Login" })
  61  |       ).toBeVisible();
  62  | 
  63  |       await loginPage.clickOnLoginButton();
  64  | 
  65  |       await this.page.waitForURL(/.*dashboard/i, { timeout: 15000 }).catch(() => {
  66  |         console.log("Dashboard navigation wait completed.");
  67  |       });
  68  |     }
  69  |   }
  70  | 
  71  |   async beforeEach(): Promise<void> {
  72  |     console.log("----- Before Each Test Case -----");
  73  |   }
  74  | 
  75  |   async afterEach(): Promise<void> {
  76  |     console.log("----- After Each Test Case -----");
  77  | 
> 78  |     await this.page.waitForLoadState("domcontentloaded");
      |                     ^ Error: page.waitForLoadState: Target page, context or browser has been closed
  79  | 
  80  |     const testInfo = test.info();
  81  | 
  82  |     // Native Playwright screenshot attachment
  83  |     if (testInfo.status !== testInfo.expectedStatus) {
  84  |       const screenshot = await this.page.screenshot({
  85  |         fullPage: true,
  86  |       });
  87  | 
  88  |       await testInfo.attach(`FAILED - ${testInfo.title}`, {
  89  |         body: screenshot,
  90  |         contentType: "image/png",
  91  |       });
  92  |     }
  93  |   }
  94  | 
  95  |   async afterAll(): Promise<void> {
  96  |     if (this.context) {
  97  |       await this.context.close();
  98  |     }
  99  |   }
  100 | 
  101 |   defineTests(): void {}
  102 | }
```