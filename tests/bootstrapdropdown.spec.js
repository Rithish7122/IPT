import {test,expect} from '@playwright/test';

test('bootstrap', async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-bootstrap-dropdown')

    await page.locator("a[href='#section-bootstrap-dropdown']")

    await page.locator('.bd-select').click()

    //1. check number of options in bootstrap dropdown
    /*const options=await page.locator('ul.bd-select-menu>li')
    console.log('number of options:',await options.count())
    await expect(options).toHaveCount(10);*/

    //2 capture by array 
    /*const options=await page.$$('ul.bd-select-menu>li')
    await expect(options.length).toBe(10);*/

    //3 print the options in bootstrap dropdown
    /*const options=await page.$$('ul.bd-select-menu>li')
    for(const option of options)
    {
        console.log(await option.textContent())
    }*/

    //4 select particular option in bootstrap dropdown
    const options=await page.$$('ul.bd-select-menu>li')
    for(let option of options)
    {
        const value= await option.textContent()
        if(value.includes('QA Engineer'))
        {
            await option.click();
            break;
        }
    }



    await page.waitForTimeout(3000)
})