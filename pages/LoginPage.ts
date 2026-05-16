import { Page } from '@playwright/test';
 export class LoginPage {

constructor(private page: Page) {}

usernameInput = '[data-test="username"]';
passwordInput ='[data-test="password"]';
loginButton = '[data-test="login-button"]';
errorMessage='[data-test="error"]';
async goto() {

        await this.page.goto(process.env.BASE_URL!);
    }
async login(username: string, password: string){

    await this.page.fill(this.usernameInput, username);

    await this.page.fill(this.passwordInput, password);

    await this.page.click(this.loginButton);
 }
}