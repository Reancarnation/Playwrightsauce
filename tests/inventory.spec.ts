import { LoginPage } from "../pages/loginpage";
import { InventoryPage } from "../pages/inventorypage";
import { test  } from "@playwright/test";

test.beforeEach('login user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto(process.env.BASEURL!);
  await loginPage.loginAs("standard_user");

});

test('')