import {test, expect} from '@playwright/test';

/*test('autosuggestion', async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-bootstrap-dropdown');

    await page.locator("a[href='#section-bootstrap-dropdown']")

    await page.getByPlaceholder('Search for Products').type('he')

    await page.waitForSelector("//li[contains(@class,'as-item')]")

    const listoptions=await page.$$("//li[contains(@class,'as-item')]")
    for(let options of listoptions)
    {
        const value=await options.textContent();
        if(value.includes('Headphone Stand'))
        {
            await options.click();
            break;
        }
    }

    await page.waitForTimeout(2000);
})*/

/*test('autosuggestion', async({page})=>{

    await page.goto('https://practice.expandtesting.com/autocomplete?utm_source=chatgpt.com');

    await page.mouse.wheel(0,300)

    await page.getByPlaceholder('Country name').type('i') //input[@value='Afghanistan']

    await page.waitForSelector("//div[@id='countryautocomplete-list']")

    const cityoptions=await page.$$("//div[@id='countryautocomplete-list']/div")

    for(let option of cityoptions)
    {
        const value=await option.textContent();
        // console.log(value)
        if(value.includes('Iceland'))
        {
            await option.click();
            break;
        }

    }

    await page.waitForTimeout(2000)
})*/

