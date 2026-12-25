import{test, expect} from '@playwright/test';

// test('textbox', async({page})=>{
//     await page.goto("https://demoqa.com/text-box?utm_source=chatgpt.com");
//     //show header
//     console.log(await page.locator(".text-center").textContent());
//     //show information
//     console.log(await page.locator("#userName-label").textContent());
//     const fullname= page.locator("#userName");
//     await fullname.fill("Rithish");
//     console.log(await fullname.inputValue());

//     console.log(await page.locator("#userEmail-label").textContent());
//     const email= page.locator("#userEmail");
//     await email.fill("rithish@gmail.com");
//     console.log(await email.inputValue());

//     console.log(await page.locator("#currentAddress-label").textContent());
//     const address= page.locator("#currentAddress");
//     await address.fill("Coimbatore");
//     console.log(await address.inputValue());

//     await page.locator("#submit").click()
//     await page.waitForTimeout(2000);
// })

// test("checkbox", async({page})=>{
//     await page.goto("https://demoqa.com/checkbox?utm_source=chatgpt.com");
//     await page.waitForTimeout(1000);

//     //expand the home list
//     await page.locator(".rc-tree-switcher").click();
//     await page.waitForTimeout(2000);

//     //expand the desktop list
//     const desktop=await page.locator(".rc-tree-switcher").nth(1);
//     await desktop.click();
//     await page.waitForTimeout(1000);
//     //select desktop
//     await page.locator('//span[contains(@aria-label,"Select Desktop")]').click();
//     await page.locator('//span[contains(@aria-label,"Select Notes")]').click();
//     await page.waitForTimeout(1000);
//     await desktop.click();

//     //expand document list
//     const document=page.locator(".rc-tree-switcher").nth(2)
//     await document.click();
//     await page.waitForTimeout(1000);
//     const workspace=page.locator(".rc-tree-switcher").nth(3)
//     await workspace.click();
//     await page.locator('//span[contains(@aria-label,"Select React")]').click();
//     // await document.click();
//     const office=page.locator(".rc-tree-switcher").nth(4);
//     await office.click();
//     await page.locator('//span[contains(@aria-label,"Select Office")]').click();
//     await page.waitForTimeout(2000);
// })


// test('radio button',async({page})=>{
//     await page.goto("https://demoqa.com/radio-button");
//     await page.waitForTimeout(1000);

//     //show the given question
//     console.log(await page.locator(".mb-3").textContent());

//     // select radio button "yes"
//     const button1=await page.locator("#yesRadio");
//     await button1.click();
//     console.log(await page.locator(".form-check-label").nth(0).textContent());
//     console.log(await page.locator(".mt-3").textContent());
//     await page.waitForTimeout(2000)

    // select radio button "impressive"
    // const button2=await page.locator("#impressiveRadio");
    // await button2.click();
    // console.log(await page.locator(".form-check-label").nth(1).textContent());
    // await page.waitForTimeout(2000);

    // select disabled radio button "no"
    // const button3=await page.locator("#noRadio")
    // await expect(button3).toBeDisabled();
    // await expect(button3).not.toBeChecked();
// })

test('buttons', async({page})=>{
    await page.goto("https://demoqa.com/buttons");

    //click "click me and verify the message"
    await page.getByRole('button',{name:'Click Me',exact:true}).click();
    console.log(await page.locator("#dynamicClickMessage").textContent());
    // await page.waitForTimeout(1000);

    //verify double click and message
    await page.getByRole('button',{name:"Double Click Me",exact:true}).dblclick();
    console.log(await page.locator("#doubleClickMessage").textContent());
    // await page.waitForTimeout(1000);

    //verify right click and message 
    await page.getByRole('button',{name:"Right Click Me",exact:true}).click({button:'right'});
    console.log(await page.locator("#rightClickMessage").textContent());
    await page.waitForTimeout(1000);
})
