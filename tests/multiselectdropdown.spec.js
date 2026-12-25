import {test,expect} from "@playwright/test";

test('multiselect', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.mouse.wheel(0,600)

    //multi select option from dropdown

    await page.selectOption('#colors',['Red', 'Blue'])

    //Assertions

    //Check number of options in dropdown
    const option=await page.locator('#colors option')
    await expect(option).toHaveCount(7);

    //check number of options and print option in dropdown using JS array
    const opt=await page.$$('#colors option')
    console.log("number of options:",opt.length)
    await expect(opt.length).toBe(7)

    //To print the options with text content
    const content=await page.$$('#colors option')
    for(const options of content)
    {
        console.log(await options.textContent())
    }

    //check presence of value in the dropdown
    const listcontent=await page.locator('#colors').textContent()
    await expect.soft(listcontent.includes('Black')).toBeFalsy()

    await page.waitForTimeout(2000)
})