import {test, expect} from '@playwright/test';

// test('checkboxs', async({page})=>{
    
//     await page.goto('https://testing.qaautomationlabs.com/checkbox.php');

    /*await expect(page).toHaveTitle('Checkbox Automation Practice — UI Automation Playground | QA Automation Labs')
    console.log(await page.title())

    //click and verify the box is checked
    await page.click('#myCheckbox')
    await expect(page.locator('#myCheckbox')).toBeChecked()
    */

    //count of checkboxes
    /*const checkboxes=await page.locator('input[type="checkbox"]')
    console.log(await checkboxes.count())*/

    //check all the boxes using loops with some disabled boxes
    /*const checkboxes=await page.locator('input[type="checkbox"]')
    const count=await checkboxes.count()

    for(let i=0;i<count;i++){
        const checkbox=checkboxes.nth(i)
            if(await checkbox.isEnabled()){
                await checkbox.check()
                await expect(checkbox).toBeChecked()

                //uncheck
                await checkbox.uncheck()
                await expect(checkbox).not.toBeChecked()
            }
    }*/


    //multiple checkboxes but select only 2 using loops
//     const checkboxes=["//input[@id='multichk1' and @type='checkbox']",
//                 "//input[@id='multichk2' and @type='checkbox']"
//     ];
//     const count=await checkboxes.length

//     for(let i=0;i<count;i++){
//         const checkbox=page.locator(checkboxes[i])
//             if(await checkbox.isEnabled()){
//                 await checkbox.check()
//                 await expect(checkbox).toBeChecked()

//                 //uncheck
//                 await checkbox.uncheck()
//                 await expect(checkbox).not.toBeChecked()
//             }
//     }

// })


test('multicheckbox', async({page})=>{
    
    await page.goto('https://www.qa-practice.com/elements/checkbox/mult_checkbox')

    await page.locator("a[href='/elements/checkbox/mult_checkbox']").click()

    /*const checkboxes=await page.locator('input[type="checkbox"]')
    const count=await checkboxes.count()

    for(let i=0;i<count;i++){
        const checkbox=checkboxes.nth(i)
        if(await checkbox.isEnabled()){
            await checkbox.uncheck()
            await expect(checkbox).not.toBeChecked()
        }
    }
    await page.getByRole('button',{name:"Submit"}).click()

    //result
    const result=await page.locator('#result-text').innerText()
    console.log('Result:',result)*/



    //selecting one or two by array function
    const checkboxes=[
        "//input[@id='id_checkboxes_0' and @type='checkbox']",
        "//input[@id='id_checkboxes_2' and @type='checkbox']"
    ];
    const count= checkboxes.length

    for(let i=0;i<count;i++){
        const checkbox=page.locator(checkboxes[i])
        if(await checkbox.isEnabled()){
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }
    }
    await page.getByRole('button',{name:"Submit"}).click()
    
    //result
    const result= await page.locator('#result-text').innerText()
    console.log('Result:',result)
})