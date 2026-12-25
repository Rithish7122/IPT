// import {test} from '@playwright/test';
// test('dropdown', async({page})=>{
//     await page.goto('https://www.testautomationcentral.com/demo/dropdown.html');
//     await page.waitForTimeout(2000);
//     await page.locator('[data-target*="simple-dropdown"]').click();
//     await page.waitForTimeout(1000);
//     await page.locator('[data-target*="styled-dropdown"]').click();
//     await page.waitForTimeout(1000);
//     await page.locator('[data-target*="multi-select-dropdown"]').click();
//     await page.waitForTimeout(1000);
//     await page.locator('[data-target*="grouped-dropdown"]').click();
//     await page.waitForTimeout(1000);
//     await page.locator('[data-target="dependent-dropdowns"]').click();
//     await page.waitForTimeout(1000);
// });

import {test} from '@playwright/test';
test('dropdowns', async({page})=>{
    await page.goto('https://www.testautomationcentral.com/demo/dropdown.html');
    await page.locator('[data-target="simple-dropdown"]').click();
    await page.locator('//select[contains(@class,"form-select")]').first().click();
    await page.selectOption('.form-select',{value:"option2"});
    await page.waitForTimeout(2000);
    await page.locator('[data-target="styled-dropdown"]').click();
    await page.selectOption('.form-select','option3');
    await page.waitForTimeout(1000);
});


