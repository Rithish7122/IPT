import {test, expect,chromium} from '@playwright/test' 
import { constrainedMemory } from 'node:process'

/*test('handling pages', async()=>{

    const browser=await chromium.launch()
    const context=await browser.newContext()

    const page1=await context.newPage()
    await page1.goto('https://testautomationpractice.blogspot.com/')
    await expect(page1).toHaveTitle('Automation Testing Practice')
    await page1.waitForTimeout(2000)

    const page2=await context.newPage()
    await page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page2).toHaveTitle('OrangeHRM')
    await page1.waitForTimeout(2000)
})*/

test('handling multiple page/windows', async()=>{

    const browser=await chromium.launch()
    const context=await browser.newContext()

    const page1=await context.newPage()
    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')

    const pagePromise= context.waitForEvent('page')
    await page1.locator('//a[@href="http://www.orangehrm.com"]').click()

    const page2=await pagePromise
    await expect(page2).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')

    await page1.bringToFront()
    await page1.waitForTimeout(2000)

    await page2.bringToFront()
    await page2.waitForTimeout(2000)

    await browser.close()
})