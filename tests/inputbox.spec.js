import {test, expect} from '@playwright/test';

test('inputbox', async({page})=>{
    
    await page.goto('https://demoqa.com/automation-practice-form')

    await page.fill('#firstName','Rithish')

    await page.fill('#lastName','R')

    await page.getByPlaceholder('name@example.com').fill('rithish@gmail.com')

    await page.locator('#gender-radio-1').click()

    await expect.soft(page.locator('#gender-radio-1')).toBeChecked()
    await expect.soft(page.locator('#gender-radio-1').isChecked()).toBeTruthy()

    await expect(page.locator("//input[@value='Female']")).not.toBeChecked()

    await page.getByPlaceholder('Mobile Number').type('1234567890')

    await page.fill('#dateOfBirthInput','26 Jul 1999')

    await page.keyboard.press('Tab')

    await page.fill('#subjectsInput','practice playwright')

    await page.locator('#hobbies-checkbox-3').click()

    await expect.soft(page.locator('#hobbies-checkbox-3')).toBeChecked()

    await page.getByPlaceholder('Current Address').fill('Coimabtore')

    await page.click('#state')

    await page.getByText('NCR',{exact:true}).click()

    await page.locator('#city').click()

    await page.getByText('Gurgaon',{exact:true}).click()

})