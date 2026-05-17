import { Page } from '@playwright/test';

export class RemoveItem {

    constructor(private page: Page) {}
    ItemBackpack = '[data-test="remove-sauce-labs-backpack"]';
    ItemBikeLight='[data-test="remove-sauce-labs-bike-light"]';
    ItemTshirt='[data-test="remove-sauce-labs-bolt-t-shirt"]'

    async removeBackpack() {
        await this.page.click(this.ItemBackpack);
    }
    async removeBikeLight() {
        await this.page.click(this.ItemBikeLight);
    }
    async removeTshirt() {
        await this.page.click(this.ItemTshirt);
    }
   
}