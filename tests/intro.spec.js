import {test} from '@playwright/test';
test('title', async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.title();
    await page.url();
    await page.waitForTimeout(4000);
    await page.goto('https://www.flipkart.com/');
    await page.title();
    await page.url();
    await page.waitForTimeout(5000);
    await page.goBack();
    await page.waitForTimeout(5000);
    await page.goForward();
    await page.waitForTimeout(5000);
});


// import {test} from '@playwright/test';
// test('locator', async({page})=>{
//     await page.goto('https://www.amazon.in/');
//     await page.locator('#twotabsearchtextbox').fill('shoe');
//     await page.waitForTimeout(2000);
//     await page.locator('#nav-search-submit-button').click();
//     await page.waitForTimeout(2000);
//     await page.locator(".nav-input").first().fill('laptop');
//     await page.waitForTimeout(5000);
//     await page.locator(".nav-progressive-attribute").first().click();
//     await page.waitForTimeout(5000);
// });

import {test} from '@playwright/test';
test('locator', async({page})=>{
    await page.goto('https://www.flipkart.com/');
    await page.waitForTimeout(5000);
    await page.keyboard.press('Escape');
    await page.getByPlaceholder('Search for Products, Brands and More').first().fill('phone');
    await page.waitForTimeout(3000);
    await page.keyboard.press('Enter');
    // await page.getByRole('button',{name:'Search for Products, Brands and More'}).click();
    await page.waitForTimeout(3000);
});