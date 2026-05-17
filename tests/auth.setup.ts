import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

setup('login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
        process.env.VALID_USERNAME!,
        process.env.VALID_PASSWORD!
    );

    await expect(page).toHaveURL(/inventory/);
    console.log("URL before save:", page.url());

    await page.waitForLoadState('networkidle');

await page.context().storageState({
    path: 'playwright/.auth/user.json'
});
});