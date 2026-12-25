import {test, expect} from '@playwright/test';

import user from '../test-data/orangedata.json';

test('hiddendropdown', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.getByPlaceholder('Username').fill(user.user.username)
    await page.getByPlaceholder('Password').fill(user.user.password)

    await page.getByRole('button',{name:'Login'}).click()

    await page.locator('a[href="/web/index.php/pim/viewPimModule"]').click()

    await page.locator('.oxd-select-text-input').click()

    await page.waitForTimeout(2000)
})