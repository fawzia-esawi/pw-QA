import { test, expect } from '@playwright/test';
import { AddItem } from '../pages/AddItem';
test.describe('Add to Cart Feature', () => {

    let add: AddItem;

    test.use({
        storageState: 'playwright/.auth/user.json'
    });

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/inventory.html');
        add = new AddItem(page);
    });

    test('addSingleItem', async ({ page }) => {

        await add.addBackpack();
        await add.openCart();

        await expect(page.locator('.cart_item'))
            .toHaveCount(1);
    });

    test('addMultipleItem', async ({ page }) => {

        await add.addBackpack();
        await add.addBikeLight();
        await add.addTshirt();
        await add.openCart();

        await expect(page.locator('.cart_item'))
            .toHaveCount(3);
    });

});