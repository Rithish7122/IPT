import {test, expect} from "@playwright/test";

/*test('mouse hover', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.mouse.wheel(0,800)

    const pointme=await page.getByText('Point Me')
    const option=await page.locator('.dropdown-content a').filter({hasText:'Mobiles'})

    await pointme.hover()
    await option.hover()

    await page.waitForTimeout(2000)
})*/

test('drag and drop', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const drag=await page.locator('#draggable')
    const drop=await page.locator('#droppable')

    //await drag.dragTo(drop) // approach 1 this is simple and easy 

    await drag.hover()  // approach 2
    await page.mouse.down()

    await drop.hover()
    await page.mouse.up()

    await page.waitForTimeout(2000)

})