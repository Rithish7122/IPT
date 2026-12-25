import {test,expect} from '@playwright/test';

/*test('assertions',async({page})=>{

    //toHaveURL
    await page.goto('https://demo.nopcommerce.com/register');
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

    //toHaveTitle
    await page.waitForTimeout(2000);
    await expect(page).toHaveTitle('nopCommerce demo store. Register');
    await page.waitForTimeout(2000);
})*/


//soft assertions

test('soft assertions', async({page})=>{

    await page.goto('https://www.saucedemo.com/')

    await expect(page).toHaveURL('https://www.saucedemo.com/')
    await expect.soft(page).toHaveTitle('Swag Labss')
    await expect(page.locator('.login_logo')).toBeVisible()
})