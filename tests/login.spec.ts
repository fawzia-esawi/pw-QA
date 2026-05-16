import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const loginTestCases = [

    {
        title: 'Valid Login',
        username: process.env.VALID_USERNAME!,
        password: process.env.VALID_PASSWORD!,
        status: true
    },

    {
        title: 'Invalid Username',
        username: process.env.INVALID_USERNAME!,
        password: process.env.VALID_PASSWORD!,
        status: false,
        error: 'Username and password do not match any user in this service'

    },

    {
        title: 'Invalid Password',
        username: process.env.VALID_USERNAME!,
        password: process.env.INVALID_PASSWORD!,
        status: false,
        error: 'Username and password do not match any user in this service'

    },

     {
        title: 'Empty Username',
        username: "",
        password: process.env.VALID_PASSWORD!,
        status: false,
        error: 'Username is required'

    },
     {
        title: 'Empty Password',
        username: process.env.VALID_USERNAME,
        password: "",
        status: false,
        error: 'Password is required'

    },
     {
        title: 'Empty Username and Password',
        username: "",
        password: "",
        status: false,
        error: 'Username is required'

    }
    ,
     {
        title: 'Locked user',
        username: process.env.LOCKED_USER!,
        password: process.env.VALID_PASSWORD!,
        status: false,
        error: 'Sorry, this user has been locked out'

    },
     {
        title: 'Capital Username',
        username: process.env.CAPITAL_USERNAME!,
        password: process.env.VALID_PASSWORD!,
        status: false,
        error: 'Username and password do not match any user in this service'

    },
     {
        title: 'Space with  Username',
        username: process.env.SPACE_USERNAME!,
        password: process.env.VALID_PASSWORD!,
        status: false,
        error: 'Username and password do not match any user in this service'

    }
];
 loginTestCases.forEach( (data) => {
        test(data.title, async ({ page }) => {

            const loginPage = new LoginPage(page);

            await loginPage.goto();

            await loginPage.login(data.username!, data.password!);

            if (data.status) {

                await expect(page).toHaveURL(/inventory/);

            }
            else{
            await expect(
            page.locator(loginPage.errorMessage)
         ).toContainText(data.error!);
            }
        });
     });