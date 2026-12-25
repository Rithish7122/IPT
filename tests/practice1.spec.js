import {test,expect} from '@playwright/test';

/*test('Check all and uncheck enabled checkboxes', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com")
    await page.mouse.wheel(0,500)

    
    const checkboxes=await page.locator("input[type='checkbox']")
    const count=await checkboxes.count()

    //Check all enabled checkboxes
    for(let i=0;i<count;i++){
        const checkbox=checkboxes.nth(i)
        if(await checkbox.isEnabled()){
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }
    }

    //Uncheck all selected checkboxes
    for(let i=0;i<count;i++){
        const uncheckbox=checkboxes.nth(i)
        if(await uncheckbox.isEnabled()){
            await uncheckbox.uncheck()
            await expect(uncheckbox).not.toBeChecked()
        }
    }
})*/

/*test.only('button', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com')

    //reusable function

    async function clickbutton(buttonName){
        const Sbutton=await page.getByRole('button',{name:buttonName});
        await Sbutton.click()
    }

await clickbutton('start')
await clickbutton('stop')
})*/

/*test('dropdown', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    //reusable function

    async function printDropdownOptions(){
        const options=await page.$$('#country option')
        for(const option of options){
            console.log(await option.textContent());
        }
    }
    await printDropdownOptions()
})*/

test('Reusable checkbox function', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/?utm_source=chatgpt.com")
    await page.mouse.wheel(0,500)

    async function handleCheckboxes(action){
        const box=await page.locator("input[type='checkbox']")
        const count=await box.count()

        for(let i=0;i<count;i++){
            const checkbox=box.nth(i)
            if(await checkbox.isEnabled()){
                if(action === 'check'){
                    await checkbox.check()
                    await expect(checkbox).toBeChecked()
                }else if(action === 'uncheck'){
                    await checkbox.uncheck()
                    await expect(checkbox).not.toBeChecked()
                }
            }
        }
    }
    //Check all enable boxes
    await handleCheckboxes('check')
    //Uncheck all enable boxes
    await handleCheckboxes('uncheck')
})

