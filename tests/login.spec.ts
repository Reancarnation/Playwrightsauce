import { test , Page , expect, BrowserContext} from "@playwright/test"
import { LoginPage } from "../pages/loginpage";
import dotenv from 'dotenv';

dotenv.config();

test.beforeEach('go to webpage', async ({ page }) => {
    await page.goto(process.env.BASEURL!);
    });

test('login with standard user', async ({ page }) => {
    const loginpage = new LoginPage(page);
    await loginpage.loginAs('standard_user');
    
    //Take screenshot of inventory page for later comparison
    await page.screenshot({ path: 'standard-user-inventory.png' });
});

test('login with locked out user', async ({ page }) => {
    const loginpage = new LoginPage(page);
    await loginpage.loginExpectingError('locked_out_user');
});

test('login with problem user', async ({ page }) => {
    const loginpage = new LoginPage(page);
    await loginpage.loginAs('problem_user');

    const inventory = page.locator('.inventory_container');

    let screenshotsAreIdentical = false;

    try {
        await expect(inventory).toHaveScreenshot('standard-user-inventory.png', {maxDiffPixelRatio: 0});
        screenshotsAreIdentical = true;
    } catch (error) {
        screenshotsAreIdentical = false;
    }  

      if (screenshotsAreIdentical) {
    throw new Error('Problem_user page is visually identical to standard_user! Test fails.');
  }
});

test('login without credentials', async ({ page }) => {
    const loginpage = new LoginPage(page);
    await loginpage.loginWithoutCredentials();
});

