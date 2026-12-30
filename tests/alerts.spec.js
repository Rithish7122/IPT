// import {test} from'@playwright/test';
// test('simple alert', async({page})=>{
//     page.on('dialog', async dialog=>{
//         console.log(dialog.type());
//         console.log(dialog.message());
//         await page.waitForTimeout(5000);
//         await dialog.accept();
//     });
//     await page.goto('https://demoqa.com/alerts');
//     await page.locator("#alertButton").click();
//     await page.waitForTimeout(2000);
// });

// import {test} from '@playwright/test';
// test('confirm alert', async({page})=>{
//     page.on('dialog', async dialog=>{
//         console.log(dialog.type());
//         console.log(dialog.message());
//         await page.waitForTimeout(3000);
//         // await dialog.accept();
//         await dialog.dismiss();
//     });
//     await page.goto('https://demoqa.com/alerts');
//     await page.locator('#confirmButton').click();
//     await page.waitForTimeout(2000);
// });

// import {test} from '@playwright/test';
// test('prompt alert', async({page})=>{
//     page.on('dialog', async dialog=>{
//         console.log(dialog.type());
//         console.log(dialog.message());
//         await page.waitForTimeout(2000);
//         // await dialog.accept("Rithish");
//         await dialog.dismiss();

//     });
//     await page.goto('https://demoqa.com/alerts');
//     await page.locator('#promtButton').click();
//     await page.waitForTimeout(3000);
// });

import {test} from '@playwright/test';
test('dialog', async({page})=>{
    page.on('dialog', async dialog=>{
        if(dialog.type()==="alert"){
            console.log(dialog.message());
            await page.waitForTimeout(2000);
            await dialog.accept();
        }else if(dialog.type()==="confirm"){
            console.log(dialog.message());
            await page.waitForTimeout(2000);
            await dialog.accept();
        }else if(dialog.type()==="prompt"){
            console.log(dialog.message());
            await page.waitForTimeout(2000);
            await dialog.accept("rithish");
        };
    });
    await page.goto('https://demoqa.com/alerts');
    await page.locator('#alertButton').click();
    await page.waitForTimeout(2000);
    await page.locator('#confirmButton').click();
    await page.waitForTimeout(2000);
    await page.locator('#promtButton').click();
    await page.waitForTimeout(2000);
});