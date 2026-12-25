import {test, expect} from '@playwright/test';

test('dropdowns', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.mouse.wheel(0,600)

    // await page.locator('#country').selectOption('France'); // select by visible text

    // await page.locator('#country').selectOption({label:'Japan'}) // select by label

    // await page.locator('#country').selectOption({value:'uk'}) //select by value

    // await page.locator('#country').selectOption({index:7}) //select by index

    // await page.selectOption('#country','Brazil') //select by text

    //check number of options in dropdown
    /*const options=await page.locator('#country option');
    await expect(options).toHaveCount(10);*/

    //check number of options in dropdown in array format
    /*const options=await page.$$('#country option');
    console.log(options.length)
    await expect(options.length).toBe(10);*/

    //check presence of value in dropdown direct method
    /*const options=await page.locator('#country').textContent()
    await expect(options.includes('Australia')).toBeTruthy()*/

    //To print the options with text content
    /*const options=await page.$$('#country option')
    for(const option of options)
    {
        console.log(await option.textContent())
    }*/

    //check presence of value in dropdown using loop function
    /*const options=await page.$$('#country option')
    let status=false;
    for(const option of options)
    {
        let value=await option.textContent()
        if(value.includes('Germany')){
            status=true;
            break;
        }
    }
    await expect(status).toBeTruthy()*/

    //This method is used to select the option by looping function
    const options=await page.locator("#country option")
    const count=await options.count()
    for(let i=0;i<count;i++)
    {
        let option=options.nth(i)
        let value=await option.textContent()
        if(value.includes('Canada')){
            await page.selectOption("#country",value)
            break;
        }
    }

    await page.waitForTimeout(2000)
})