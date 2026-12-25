// import {test} from '@playwright/test';
// test('exercise', async({page})=>{
//     await page.goto('https://demoqa.com/text-box');
//     const fullname= await page.locator('#userName');
//     await fullname.type('John Doe');
//     await page.waitForTimeout(2000);
// });

// import {test} from '@playwright/test';
// test('exercise', async({page})=>{
//     await page.goto('https://www.google.com/');
//     const search=await page.locator('#APjFqb');
//     await search.type('Playwright Tutorial');
//     await search.press('Enter');
// });

// import {test} from '@playwright/test';
// test('exercise', async({page})=>{
//     await page.goto('https://demoqa.com/text-box');
//     await page.locator('#userName').type("Rithish");
//     await page.keyboard.press('Tab');
//     await page.locator('#userEmail').type('rithishavi@gmail.com');
//     await page.waitForTimeout(2000);
// })

// import {test} from '@playwright/test';
// test('exercise', async({page})=>{
//     await page.goto('https://www.google.com/');
//     await page.locator('#APjFqb').click();
//     await page.keyboard.down('Shift');
//     for(const letter of 'playwright'){
//         await page.keyboard.press(letter);
//     };
//     await page.keyboard.up('Shift');
//     await page.waitForTimeout(2000);
// });

// import {test} from '@playwright/test';
// test('exercise', async({page})=>{
//     await page.goto('https://www.google.com/');
//     await page.locator('#APjFqb').click();
//     await page.keyboard.type('Automation');
//     await page.waitForTimeout(2000);
//     for(let i=0;i<5;i++){
//         await page.keyboard.press('Backspace');
//     };
//     await page.waitForTimeout(2000);
// });


// import {test} from '@playwright/test';
// test('exercise', async({page})=>{
//     await page.goto('https://www.google.com/');
//     await page.locator('#APjFqb').click();
//     await page.keyboard.type('playwrit');
//     await page.waitForTimeout(2000);
//     await page.keyboard.press('ArrowLeft');
//     await page.keyboard.type('gh')
//     await page.waitForTimeout(2000);
// });

import {test} from '@playwright/test';
test('exercise', async({page})=>{
    await page.goto('https://www.google.com/');
    await page.locator('#APjFqb').click();
    await page.keyboard.type('Hello World');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+A');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Delete');
    await page.waitForTimeout(1000);
});