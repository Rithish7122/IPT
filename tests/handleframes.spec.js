import {test, expect} from '@playwright/test';

/*test('frames', async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')

    //to count the number of frames
    const frames=await page.frames()
    console.log('Number of frames:',frames.length)

    //interacting the frames with name or url
    /*const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await frame1.fill("[name='mytext1']",'rithish');*/

    //using frame locator
    /*const inputbox=await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']")
    await inputbox.fill('hello')*/

    /*const inputbox2=await page.frameLocator("frame[src='frame_2.html']").locator("[name='mytext2']")
    await inputbox2.fill("rithish")



    await page.waitForTimeout(2000)
})*/

/*test('frames', async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-frame-counting')

    await page.getByTestId('pp-side-nav-frame-counting').click()

    const frame_1=await page.frameLocator('#frame-flight-status')
    const text_1=await frame_1.locator('body').innerText()
    console.log(text_1)

    const frame_2=await page.frameLocator('#frame-hotel-avail')
    const text_2=await frame_2.locator('body').innerText()
    console.log(text_2)

    const mainframe=await page.frameLocator('#section-frame-counting')
    const text_3=await mainframe.locator('.text-xl font-bold text-pw-red').innerText()
    console.log(text_3)

    await page.waitForTimeout(2000)
})*/

test('frames',async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-frame-counting')

    await page.getByTestId('pp-side-nav-frame-counting').click()

    const frame=await page.locator('#travel-dashboard iframe')
    await expect(frame).toHaveCount(2)

    
    
})