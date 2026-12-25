import { test,expect } from "@playwright/test";

test('locator', async({page})=>{
    await page.goto('https://www.google.com/?gfe_rd=cr&ei=8ivGVY_0O-7I8Aez3ZGAAg')
    //locator approachs  1
    // await page.locator('.gLFyf').click()
    //approach 2
    // await page.click('.gLFyf')
    //approach 3
    await page.click("id=ti6dpd")

    
})