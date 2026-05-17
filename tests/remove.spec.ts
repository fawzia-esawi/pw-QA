import { test, expect } from '@playwright/test';
import { AddItem } from '../pages/AddItem';
import { RemoveItem } from '../pages/Remove';

import { CheckoutPage } from '../pages/Checkout';

test.describe('Remove Feature', () => {

    let add: AddItem;
    let remove:RemoveItem;

    test.use({
        storageState: 'playwright/.auth/user.json'
    });

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/inventory.html');

        add = new AddItem(page);
        remove = new RemoveItem(page);

    });

    test('Remove Item When i have one item in cart', async ({ page }) => {

        await add.addBikeLight();
        await add.openCart();
        await expect(page.locator('.cart_item')).toHaveCount(1);
        await remove.removeBikeLight();
        await add.openCart();
        await expect(page.locator('.cart_item')).toHaveCount(0);

    });
     test('Remove Item When i have Multiple item in cart', async ({ page }) => {

    await add.addBackpack();
    await add.addBikeLight();
    await add.addTshirt();

    await add.openCart();

    await remove.removeBackpack();

    await expect(page.locator('.cart_item')).toHaveCount(2);

    await remove.removeBikeLight();

    await expect(page.locator('.cart_item')).toHaveCount(1);
    
    
});

});