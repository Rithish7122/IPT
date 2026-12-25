/*import {test} from '@playwright/test';
test('alert', async({page})=>{
    await page.goto('https://www.flipkart.com/');
    await page.waitForTimeout(2000);
    try{
        await page.waitForSelector('.xkp9Hl',{timeout:10000});
        await page.locator('.xkp9Hl').click();
        await page.waitForTimeout(2000);
    }catch{
        console.log("popup not came");
    };
    
    await page.locator('//input[type="text"]').first().fill("9894273455");
    await page.waitForTimeout(2000);
});*/