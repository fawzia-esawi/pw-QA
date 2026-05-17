import { test, expect } from '@playwright/test';
import { AddItem } from '../pages/AddItem';
import { CheckoutPage } from '../pages/Checkout';

test.describe('Checkout Feature', () => {

    let add: AddItem;
    let checkout: CheckoutPage;

    test.use({
        storageState: 'playwright/.auth/user.json'
    });

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/inventory.html');

        add = new AddItem(page);
        checkout = new CheckoutPage(page);
    });

    test('Checkout Single Item', async ({ page }) => {

        await add.addBackpack();

        await add.openCart();

        await page.click('[data-test="checkout"]');

        await checkout.checkoutInfo(
            'Fawzia',
            'Esawi',
            '1234'
        );

        await checkout.finishCheckout();

        await expect(
            page.locator('.complete-header')
        ).toHaveText('Thank you for your order!');
    });
        test('Checkout Multiple Items', async ({ page }) => {

        await add.addBackpack();
        await add.addBikeLight();
        await add.addTshirt();

        await add.openCart();

        await page.click('[data-test="checkout"]');

        await checkout.checkoutInfo(
            'Fawzia',
            'Esawi',
            '1234'
        );

        await checkout.finishCheckout();

        await expect(
            page.locator('.complete-header')
        ).toHaveText('Thank you for your order!');
    });

});