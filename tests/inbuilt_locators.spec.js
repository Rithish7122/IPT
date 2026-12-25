/*
page.getByAltText() - to locate an element, usually image, by its text alternative.
page.getByPlaceholder() - to locate an input by its placeholder.
page.getByRole() - to locate by explicit and implicit accessibility attributes.
page.getByText() - to locate by text content.

page.getByLabel() - to locate a form control by associated label's text.

page.getByTitle() - to locate an element by its title attribute.
page.getByTestId() - to locate an element based on its data-testid attribute (other attributes can be configured).
*/


import {test, expect} from '@playwright/test';

test('inbuilt_locators', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    //getByAltText()

    const logo=await page.getByAltText('company-branding');
    await expect(logo).toBeVisible();

    //getByPlaceholder()

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');

    //getByRole()
    await page.getByRole('button',{name:" Login "}).click();

    //getByText()
    const name=await page.locator("//p[@class='oxd-userdropdown-name']").textContent()
    await expect(await page.getByText(name)).toBeVisible();


    const time=await page.locator("//p[@class='oxd-text oxd-text--p']").nth(1).textContent();
    await expect(await page.getByText(time)).toBeVisible();
    
})

