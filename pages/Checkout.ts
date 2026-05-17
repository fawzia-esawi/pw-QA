import { Page } from '@playwright/test';

export class CheckoutPage {

    constructor(private page: Page) {}

       firstName='[data-test="firstName"]';
       lastName='[data-test="lastName"]';
       postalCode='[data-test="postalCode"]';
       buttonContinue='[data-test="continue"]';
       buttonfinish='[data-test="finish"]';

    async checkoutInfo(firstName: string, lastName: string,zip: string) 
    {

        await this.page.fill(this.firstName, firstName);

        await this.page.fill(this.lastName, lastName);

        await this.page.fill(this.postalCode, zip);

        await this.page.click(this.buttonContinue);
    }

    async finishCheckout() {
        await this.page.click(this.buttonfinish);
    }
}