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
    await page.waitForTimeout(1000);
});