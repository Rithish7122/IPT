// import {test} from '@playwright/test';
// test('sauce demo', async({page})=>{
//     await page.goto('https://www.saucedemo.com/?utm_source=chatgpt.com');
//     const name = await page.locator("#user-name");
//     await name.fill("standard_user");
//     console.log(await name.inputValue());
//     const password= await page.locator('#password');
//     await password.fill('secret_sauce')
//     console.log(await password.inputValue());
//     await page.locator(".submit-button").click()
//     const menu=await page.locator("#react-burger-menu-btn");
//     await menu.click();
//     await page.locator("#about_sidebar_link").click();
//     await page.waitForTimeout(1000);
//     await page.goBack();
//     await menu.click();
//     const closemenu= await page.locator("#react-burger-cross-btn");
//     await closemenu.click();
//     const cart= await page.locator("#shopping_cart_container");
//     await cart.click();
//     await page.waitForTimeout(1000);
//     await page.goBack();
//     const item= await page.locator("[data-test='inventory-item-name']");
//     await item.filter({hasText:'Sauce Labs Backpack'}).click();
//     await page.waitForTimeout(1000);
//     console.log(await page.locator("[data-test='inventory-item-desc']").textContent());
//     console.log(await page.locator("[data-test='inventory-item-price']").textContent());
//     await page.locator("#add-to-cart").click();
//     await cart.click();
//     await page.locator("#checkout").click();
//     console.log(await page.locator("[data-test='title']").textContent());
//     const checkFname = await page.locator("#first-name");
//     await checkFname.fill("Rithish");
//     const checkLname = await page.locator("#last-name");
//     await checkLname.fill("R");
//     const zipcode = await page.locator("#postal-code");
//     await zipcode.fill("641038");
//     await page.locator("#continue").click();
//     console.log(await page.locator("[data-test='title']").textContent());
//     console.log(await page.locator("[data-test='payment-info-label']").textContent());
//     console.log(await page.locator("[data-test='payment-info-value']").textContent());
//     console.log(await page.locator("[data-test='shipping-info-label']").textContent());
//     console.log(await page.locator("[data-test='shipping-info-value']").textContent());
//     console.log(await page.locator("[data-test='total-info-label']").textContent());
//     console.log(await page.locator("[data-test='total-label']").textContent());
//     await page.locator("#finish").click();
//     console.log(await page.locator("[data-test='complete-header']").textContent());
//     await page.locator("#back-to-products").click();
//     await menu.click();
//     await page.locator("#logout_sidebar_link").click();
//     await page.waitForTimeout(2000);
// })

// import {test,expect} from '@playwright/test';

// test("incorrect login", async({page})=>{
//     await page.goto("https://www.saucedemo.com/");
//     //login details
//     const username= await page.locator("#user-name");
//     await username.fill("standard_use");
//     const password= await page.locator("#password");
//     await password.fill("secret_sauce");
//     //button usage
//     await page.locator("#login-button").click();
//     //verify the error message
//     const error=await (page.locator("[data-test='error']"));
//     await expect(error).toBeVisible();
//     console.log(await error.textContent());
// })

import{test, expect} from '@playwright/test';

test("locked_user", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    //login details
    const username= await page.locator("#user-name");
    await username.fill("locked_out_user");
    const password= await page.locator("#password");
    await password.fill("secret_sauce");
    //button usage
    await page.locator("#login-button").click();
    //verify the error message
    const error=await (page.locator("[data-test='error']"));
    await expect(error).toBeVisible();
    console.log(await error.textContent());
})
