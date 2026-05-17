import { Page } from '@playwright/test';

export class AddItem {

    constructor(private page: Page) {}
    ItemBackpack = '[data-test="add-to-cart-sauce-labs-backpack"]';
    ItemBikeLight='[data-test="add-to-cart-sauce-labs-bike-light"]';
    ItemTshirt='[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]'
    openCarts='.shopping_cart_link';

    async addBackpack() {
        await this.page.click(this.ItemBackpack);
    }
    async addBikeLight() {
        await this.page.click(this.ItemBikeLight);
    }
    async addTshirt() {
        await this.page.click(this.ItemTshirt);
    }
    async openCart() {
        await this.page.click(this.openCarts);
    }
}