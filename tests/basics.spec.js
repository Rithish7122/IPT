// import {test} from '@playwright/test';
// test('page', async({page})=>{
//     await page.goto('https://www.flipkart.com/');
//     await page.waitForTimeout(3000);
//     await page.reload();
//     await page.goto('https://www.apple.com/in/?cid-oas-in-domains-apple.in/');
//     await page.waitForTimeout(2000);
//     await page.goBack();
// });

import {test} from '@playwright/test';
test("search", async({page})=>{
    await page.goto('https://www.flipkart.com/');
    await page.waitForTimeout(1000);
    // await page.keyboard.press('Escape');
    // await page.waitForTimeout(1000);
    // await page.locator('//input[@placeholder="Search for Products, Brands and More"]').first().fill('playstation 5');
    // // await page.waitForTimeout(1000);
    // await page.keyboard.press('Enter');
    // // await page.waitForTimeout(1000);
    // // await page.reload();
    // // await page.waitForTimeout(1000);
    // await page.getByAltText('FLIPKART').first().click();
    // // await page.waitForTimeout(1000);
    // await page.getByPlaceholder('Search for Products, Brands and More').first().fill('macbook m5');
    // await page.keyboard.press('Enter');
    // // await page.waitForTimeout(1000);
    // await page.locator('a[href*="/viewcart"]').first().click();
    // // await page.waitForTimeout(1000);
    // await page.getByAltText('FLIPKART').first().click()
    // await page.locator('a[href="/ss-26-base-inline-at-store"]').click();
    // // await page.waitForTimeout(1000);
    // await page.locator('a[href*="/mobile-phones-store"]').click();
    // // await page.waitForTimeout(1000);
    // await page.locator('a[href="/new-elec-clp-march-at-store"]').click();
    // // await page.waitForTimeout(1000);
    // await page.locator('a[href="/bpc-bau-new-inline-at-store"]').click();
    // // await page.waitForTimeout(1000);
    // await page.locator('//a[contains(@href, "/bpc-bau-new-inline-at-store")]');
    // // await page.waitForTimeout(1000);
    // await page.getByPlaceholder('Search for Products, Brands and More').first().fill('playstation');
    // await page.keyboard.press('Enter');
    // await page.waitForTimeout(1000);
    // await page.locator('//div[text()="Price -- High to Low"]').click();
    // await page.locator('//div[text()="Price -- Low to High"]').click();
    // await page.waitForTimeout(2000);
    // await page.locator('//img[@alt="FZGAMES DualShock Controller, Black, Wired Gaming Gamepad compatible with PS2 Console NA GB with Yes"]').first().click();
    // await page.waitForTimeout(2000);
});




import {test} from '@playwright/test';
test ('mouse action',async({page})=>{
    await page.goto('https://vinothqaacademy.com/mouse-event/');
    // await page.locator("#resetBtn").click();
    // await page.waitForTimeout(8000);
    // // await page.locator("#doubleBtn").dblclick();
    // // await page.waitForTimeout(8000); 
    // await page.locator("#rightBtn").click({
    //     button:"right"
    // });
    // // await page.waitForTimeout(8000); 
    // // // await page.locator("doubleBtn").dblclick();
    // // await page.waitForTimeout(8000); 
    // await page.locator('#tooltipTarget').hover();
    // await page.waitForTimeout(3000);
    // await page.mouse.move(300,200);
    // await page.mouse.down();
    // await page.mouse.move(400,100);
    // await page.mouse.up();
    // await page.waitForTimeout(3000);
    // await page.mouse.move(300,200);
    // await page.mouse.down();
    // await page.mouse.click(300,200); 
    //  await page.mouse.move(400,100);
    // await page.mouse.up();
    //drag and drop
    // const source = page.locator('#dragItem');
    // const target = page.locator('.draggable');
    // const source1 = await source.boundingBox();
    // const target2 = await target2.boundingBox();
    // await page.mouse.move()

    // await source.dragTo(target);
    //  await page.waitForTimeout(3000);
    // await page.mouse.wheel(500,200);
    // await page.waitForTimeout(8000);
    //scrollIntoviewifnedded();
    
     


})