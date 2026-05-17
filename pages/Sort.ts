import { Page } from '@playwright/test';

export class Sort {

    constructor(private page: Page) {}
    buttonSelect= '[data-test="product-sort-container"]';
    ValuesortA_Z = 'az';
    ValuesortPrice_H_L='hilo';

    async sortFromA_Z() {
        await this.page.selectOption(
        this.buttonSelect,
        this.ValuesortA_Z
    );
    }
    async sortPriceFrom_H_L() { 
        await this.page.selectOption(
        this.buttonSelect,
        this.ValuesortPrice_H_L);
    }
   async getProductNames() {
    return await this.page
        .locator('.inventory_item_name')
        .allTextContents();
}
async getProductPrice() {
    return await this.page
        .locator('.inventory_item_price')
        .allTextContents();
}
}