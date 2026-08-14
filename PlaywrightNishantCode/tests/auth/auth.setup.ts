import { test as setup, Page } from "@playwright/test";
import { Test_Configu } from "../Config/test-config";
import { LoginPage } from "../Pages/LoginPage";

setup("authenticate", async ({ page }: { page: Page }) => {
  // 1. Navigate to Base URL
  await page.goto(Test_Configu.baseURL);
  await page.waitForLoadState("domcontentloaded");

  // 2. Perform Login
  const loginPage = new LoginPage(page);
  await loginPage.enterUserName(Test_Configu.username);
  await loginPage.enterUserPassword(Test_Configu.password); // 👈 Fixed: enterUserPassword
  await loginPage.clickOnLoginButton();

  // 3. Wait for Dashboard Redirection
  await page.waitForURL(/.*dashboard/i, { timeout: 15000 });

  // 4. Save Session State
  await page.context().storageState({
    path: Test_Configu.authFile,
  });

  console.log(`✅ Session successfully saved to ${Test_Configu.authFile}`);
});