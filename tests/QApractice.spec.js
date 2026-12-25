import {test, expect} from '@playwright/test';
import QA_practice from '../test-data/QA_practice.json';
import { exec } from 'node:child_process';

//updating details of login page from  'https://qa-practice.razvanvancea.ro/auth_ecommerce.html'

/*test('validate login & logout page', async({page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')

    await page.locator('input[type="email"]').fill(QA_practice.login_user.username_email)

    await page.locator('input[type="password"]').fill(QA_practice.login_user.user_password)

    await page.waitForTimeout(2000)

    await page.locator('#submitLoginBtn').click()

    await page.waitForTimeout(2000)

    await page.getByText('Log Out').click()

    await page.waitForTimeout(2000)
})*/

/*test('registry form', async({page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/register.html')

    await page.locator('input[type="text"]').nth(0).fill(QA_practice.registry_form.first_name)

    await page.locator('input[type="text"]').nth(1).fill(QA_practice.registry_form.last_name)

    await page.locator('input[type="tel"]').fill(QA_practice.registry_form.phone_number)

    await page.locator('#countries_dropdown_menu').selectOption('India')

    await page.locator('input[type="email"]').fill(QA_practice.registry_form.email)

    await page.locator('input[type="password"]').fill(QA_practice.registry_form.password)

    await page.locator('input[type="checkbox"]').check()

    await page.waitForTimeout(2000)

    await page.locator('button[type="submit"]').click()

    const msg= page.locator('#message')

    await expect(msg).toContainText("The account has been successfully created!")

    await page.waitForTimeout(2000)
})*/

//working in buttons - checkboxes
/*test('validate the checkboxes enabled', async({page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/checkboxes.html')

    async function handleCheckboxes(){

        const boxes=await page.locator('input[type="checkbox"]');
        const count= await boxes.count()

        await expect(count).toBe(3)

        for(let i=0;i<count;i++){
            const checkbox=boxes.nth(i)
            if(await checkbox.isEnabled()){
                console.log("Checkbox is Enable",i+1)
            }
        }
    }
    await handleCheckboxes()

})*/

//practicing realtime login page by automating 
// url: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login?utm_source=chatgpt.com

/*test('automating login page', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login?utm_source=chatgpt.com')

    async function login(){

        await page.getByPlaceholder('Username').fill('Admin')

        await page.locator('input[type="password"]').fill('admin123')

        await page.locator('button[type="submit"]').click()

        const dashboard= page.getByText('Dashboard').nth(0)

        await expect(dashboard).toHaveText('Dashboard')

        await page.waitForTimeout(2000)
    }

    await login()
})*/

/*test('Negative login Password', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    async function invalidPassword(){

        await page.locator('input[name="username"]').fill('Admin')

        await page.locator('input[type="password"]').fill('wrong123')

        await page.locator('button[type="submit"]').click()

        const errmsg=page.getByText('Invalid credentials')

        await expect(errmsg).toBeVisible()

        await expect(errmsg).toHaveText('Invalid credentials')
    }

    await invalidPassword()
})*/

/*test('blank creditials in login page', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    async function blankLogin(){

        await page.locator('input[name="username"]').fill('')

        await page.locator('input[type="password"]').fill('')

        await page.locator('button[type="submit"]').click()

        const errusername=page.getByText('Required').nth(0)
        const errpassword=page.getByText('Required').nth(1)

        await expect(errusername).toBeVisible()
        await expect(errpassword).toBeVisible()

        await expect(errusername).toHaveText('Required')
        await expect(errpassword).toHaveText('Required')
    }

    await blankLogin()
})*/

/*test('validating with username only', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    async function usernameOnly(){

        await page.locator('input[name="username"]').fill('Admin')

        await page.locator('input[type="password"]').fill('')

        await page.locator('button[type="submit"]').click()

        const errmsg= page.getByText('Required')

        await expect(errmsg).toHaveCount(1)
        await expect(errmsg).toBeVisible()
        await expect(errmsg).toHaveText('Required')
    }
    
    await usernameOnly()
})*/

/*test('validating with password only', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    async function passwordOnly(){

        await page.locator('input[type="password"]').fill('admin123')

        await page.locator('button[type="submit"]').click()

        const errmsg= page.getByText('Required')

        await expect(errmsg).toHaveCount(1)
        await expect(errmsg).toBeVisible()
        await expect(errmsg).toHaveText('Required')    
    }
    await passwordOnly()
})*/

/*test('verifying dashboard after login', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    async function validlogin(){

        await page.locator('input[name="username"]').fill('Admin')
        await page.locator('input[type="password"]').fill('admin123')
        await page.locator('button[type="submit"]').click()

        await expect(page).toHaveURL(/dashboard/)
    }
    await validlogin()

    async function dashBoard(){

        const heading= page.getByText('Dashboard').first()

        const admin=page.getByRole('link',{name:'Admin'})

        const pim=page.getByRole('link',{name:'PIM'})

        const leave=page.getByRole('link',{name:'Leave'})

        await expect(heading).toBeVisible()
        await expect(admin).toBeVisible()
        await expect(pim).toBeVisible()
        await expect(leave).toBeVisible()
        
    }
    await dashBoard()
})*/

test('Verify admin module navigation', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
    async function validlogin(){

        await page.locator('input[name="username"]').fill('Admin')
        await page.locator('input[type="password"]').fill('admin123')
        await page.locator('button[type="submit"]').click()

        await expect(page).toHaveURL(/dashboard/)
    }
    await validlogin()
    await page.waitForSelector('//a[.//span[text()="Admin"]]')
    await page.locator('//a[.//span[text()="Admin"]]').first().click()
    await expect(page).toHaveURL(/admin/)

    /*async function adminMenu(){

        await page.getByText('Admin').click()

        // await expect(page).toHaveURL(/admin/)

        const heading=await page.getByText('System Users')
        
        // await expect(heading).toBeVisible()

        const username= page.locator('.oxd-input.oxd-input--active').nth(1)
        
        // await expect(username).toBeEnabled()
        // await expect(username).toBeVisible()

        const search=page.locator('button[type="submit"]')

        // await expect(search).toBeVisible()

        const reset=page.getByRole('button',{name:'Reset'})

        // await expect(reset).toBeVisible()

    }
    await adminMenu()*/

    // async function existingUser(){

    //     await page.locator('.oxd-input.oxd-input--active').nth(1).fill('Admin')

    //     await page.locator('button[type="submit"]').click()

    // }
    // await existingUser()

    async function employeeTable(){

        const hrmtable=await page.locator('.orangehrm-container')

        //total number of rows and columns
        const rows= await hrmtable.locator('div.oxd-table-body div.oxd-table-card').all()
        const count=rows.count()
        console.log('No of rows:',await count)

    }
    // await employeeTable()
})