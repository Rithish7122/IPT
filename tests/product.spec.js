import {test, expect} from '@playwright/test';
import users from '../test-data/users.json';
import address from '../test-data/address.json';

test('product', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(users.validUser.username);
    await page.locator('#password').fill(users.validUser.password);
    await page.getByRole('button',{name:"Login"}).click();
    const products=await page.getByText("Products")
    await expect(products).toBeVisible();
    await page.getByText('Sauce Labs Backpack').click();
    await page.getByRole('button',{name:"Add to cart"}).click();
    await page.locator('.shopping_cart_link').click();
    const product=await page.getByText("Sauce Labs Backpack");
    await expect(product).toBeVisible();
    await page.getByRole('button',{name:"checkout"}).click();
    const checkout= page.getByText("Checkout: Your Information");
    await expect(checkout).toBeVisible();
    await page.locator('#first-name').fill(address.checkout.FirstName);
    await page.locator('#last-name').fill(address.checkout.LastName);
    await page.locator('#postal-code').fill(address.checkout.Zipcode);
    await page.getByRole('button',{name:"continue"}).click()
    const overview= page.getByText("Checkout: Overview");
    await expect(overview).toBeVisible();
    await page.getByRole('button',{name:"finish"}).click();
    const complete= page.getByText("Checkout: Complete!");
    await expect(complete).toBeVisible();
    const order=page.getByText("Thank you for your order!");
    await expect(order).toBeVisible();
    await page.getByText("Back Home").click();
    await page.getByText("Open Menu").click();
    await page.getByText("Logout").click();
    const confirm= page.locator("#login-button");
    await expect(confirm).toBeVisible();
    await page.waitForTimeout(3000);
})