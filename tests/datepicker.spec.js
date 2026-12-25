import {test,expect} from '@playwright/test';

/*test('datepicker', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    await page.mouse.wheel(0,900)

    //direct fill approach
    await page.locator('#datepicker').fill('07/26/1999')

    //using loop option to select year and month

    const year="2027"
    const month="April"
    const date="10"

    await page.click('#datepicker')

    while(true)
    {
        const presentyear=await page.locator(".ui-datepicker-year").textContent();
        const presentmonth=await page.locator(".ui-datepicker-month").textContent();
        if(presentyear==year && presentmonth==month)
        {
            break;
        }
        await page.locator('[title="Next"]').click()
    }

    //selecting date using loops

    /*const dates=await page.$$("//a[@class='ui-state-default']")

    for(const dt of dates)
    {
        if(await dt.textContent()==date)
        {
            await dt.click()
            break
        }
    }

    //direct approach of selecting date
    
    await page.click(`//a[@class='ui-state-default'][text()='${date}']`)

    await page.waitForTimeout(2000)
})*/

/*test('datepicker2', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    await page.mouse.wheel(0,1000)

    await page.click('#txtDate')

    const date="30"
    await page.locator('.ui-datepicker-month').selectOption('6')
    await page.locator('.ui-datepicker-year').selectOption('2029')
    await page.click(`//a[@class='ui-state-default'][text()='${date}']`)

    await page.waitForTimeout(2000)


})*/


test('datepicker3', async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html#section-datepicker-arrow')

    await page.getByTestId('pp-side-nav-datepicker-arrow').click()

    await page.locator('#dp-arrow-input').click()

    //selecting month and year

    const month_year='April 2027'
    const date='16'

    while(true)
    {
        const curr_month_year=await page.locator('#dp-arrow-month-label').textContent()
        if(curr_month_year==month_year)
        {
            break
        }
        await page.getByTestId('dp-arrow-next').click()
    }

    await page.click(`//td[@class='dp-cell'][text()='${date}']`)


    await page.waitForTimeout(2000);
})