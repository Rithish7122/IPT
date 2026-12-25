// import {test} from '@playwright/test';
// test('textbox', async({page})=>{
//     await page.goto('https://demoqa.com/text-box');
//     await page.evaluate(()=>{document.body.style.zoom="70%"});
//     await page.waitForTimeout(4000);
//     await page.locator('#userName').fill('Rithish');
//     await page.locator('#userEmail').fill('rithishr@gmail.com');
//     await page.locator('#currentAddress').fill('2nd street,chennai');
//     await page.locator('#permanentAddress').fill('4th street,chennai');
//     await page.waitForTimeout(3000);
//     await page.locator('#submit').click();
//     await page.waitForTimeout(3000);
// });

// import {test} from '@playwright/test';
// test ('locator', async({page})=>{
//     await page.goto('https://www.testautomationcentral.com/demo/dropdown.html');
//     await page.click('[data-target="simple-dropdown"]');
//     await page.selectOption('.form-select','option2');
//     await page.waitForTimeout(1000);
//     await page.click('[data-target="styled-dropdown"]');
//     await page.selectOption('[class="form-select block w-full mt-1 border-blue-500 text-blue-500"]',{value:'option3'});
//     await page.waitForTimeout(1000);
// });

// import {test} from '@playwright/test';
// test('dropdown', async ({page})=>{
//     await page.goto('https://www.testautomationcentral.com/demo/dropdown.html');
//     await page.selectOption('[data-target="simple-dropdown"]',{value:"option1"});
//     await page.waitForTimeout(2000);
// })


import {test} from '@playwright/test';
test()