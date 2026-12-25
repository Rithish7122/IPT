import {test,expect} from '@playwright/test';
import users from '../test-data/users.json';

// test('login valid demo', async({page})=>{
//     await page.goto('https://www.saucedemo.com/');
//     await page.locator('#user-name').fill(users.validUser.username);
//     await page.locator('#password').fill(users.validUser.password);
//     await page.getByRole('button',{name:"Login"}).click();
//     const product= page.getByText("Products");
//     await expect(product).toBeVisible();
//     await page.getByRole('button',{name:"Open Menu"}).click();
//     await page.getByText("Logout").click();
//     await expect(page.getByRole('button',{name:"Login"})).toBeVisible();
// });

// test('invaliduser login', async({page})=>{
//     await page.goto('https://www.saucedemo.com/');
//     await page.locator('#user-name').fill(users.invalidUser.username);
//     await page.locator('#password').fill(users.invalidUser.password);
//     await page.getByRole('button',{name:'Login'}).click();
//     await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
//     await page.waitForTimeout(2000);
// })


import sauce_user from '../test-data/sauce_user.json';
test('login',async({page})=>{
    //launching application
    await page.goto('https://www.saucedemo.com/');
    //looping the user credentials
    for(const user of sauce_user.user){
        await page.locator('#user-name').fill(user.username);
        await page.locator('#password').fill(user.password);
        await page.getByRole('button',{name:'Login'}).click();
        //verify the inventory visibility
        const product= page.getByText("Products");
        await expect(product).toBeVisible();
        //login successful
        console.log(`Login successfull:${user.username}`)
        //logout
        await page.getByRole('button',{name:"Open Menu"}).click();
        await page.getByText("Logout").click();
        await expect(page.getByRole('button',{name:"Login"})).toBeVisible();
        console.log(`Logout Sucessfull:${user.username}`);

    }
    
})


