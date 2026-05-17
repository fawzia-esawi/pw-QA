 import { test, expect } from '@playwright/test';
 import { Sort } from '../pages/Sort';
 
 import { CheckoutPage } from '../pages/Checkout';
 
 test.describe('Sort Feature', () => {
 
     let sort: Sort;
     
 
     test.use({
         storageState: 'playwright/.auth/user.json'
     });
 
     test.beforeEach(async ({ page }) => {
 
         await page.goto('https://www.saucedemo.com/inventory.html');
 
            sort = new Sort(page);
 
     });
 
     test('Sort from A-Z ', async ({ page }) => {
           await sort.sortFromA_Z();
           const items = await sort.getProductNames();
          const sortedItems = [...items].sort();
          expect(items).toEqual(sortedItems);
        });
      test('Sort Price from High to Low ', async ({ page }) => {

        await sort.sortPriceFrom_H_L();

         const pricesText = await sort.getProductPrice();

         const prices = pricesText.map(price => Number(price.replace('$', '')));

         const sortedPrices = [...prices].sort((a, b) => b - a);

         expect(prices).toEqual(sortedPrices);
        });
 
 });