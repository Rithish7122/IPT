import {test, expect} from '@playwright/test';

/*test('alert with OK', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.on('dialog',async dialog=>{

        await expect(dialog.type()).toContain('alert')
        await expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()

    })

    await page.getByRole('button',{name:'Simple Alert'}).click()

    await page.waitForTimeout(2000)
})*/

/*test('alert with OK & cancel', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.on('dialog', async dialog=>{

        await expect(dialog.type()).toContain('confirm')
        await expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()
    })

    await page.getByRole('button',{name:'Confirmation Alert'}).click()

    await expect(page.locator('#demo')).toHaveText('You pressed OK!')

    await page.waitForTimeout(2000)
})*/

test('alert with prompt', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.on('dialog', async dialog=>{

        await expect(dialog.type()).toContain('prompt')
        await expect(dialog.message()).toContain('Please enter your name:')
        await dialog.accept('John')
    })

    await page.getByRole('button',{name:'Prompt Alert'}).click()

    await expect(page.locator('#demo')).toHaveText('Hello John! How are you today?')

    await page.waitForTimeout(2000)
})