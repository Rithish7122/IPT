// import {test} from '@playwright/test';
// test('webtable', async({page})=>{
//     await page.goto('https://demoqa.com/webtables');
//     await page.waitForTimeout(2000);
//     const table = await page.locator('.-striped');
//     const columns=await page.locator('thead tr th');

//     const rows=await page.locator('tbody tr');
//     console.log(await columns.count());
//     console.log(await rows.count());
// })


import {test, expect} from '@playwright/test';
test('webtable', async({page})=>{
    await page.goto('https://practice-automation.com/tables/');
    const table=await page.locator('#tablepress-1');
    const columns=await table.locator('thead tr th');
    console.log(await columns.count());
    expect(await columns.count()).toBe(3);
    const rows=await table.locator('tbody tr');
    console.log(await rows.count());
    expect(await rows.count()).toBe(10);
    for(let i=0;i<rows;i++){
        const row=rows.nth(i).locator('td');
        for(let j=0;j< await row.count();j++){
            const text=await row.nth(j).textContent();
            console.log(text);
        }
    }
});