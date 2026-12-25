import {test, expect} from '@playwright/test';


// test('multi-locators',async({page})=>{
//     await page.goto('https://www.saucedemo.com/');
//     await page.fill("id=user-name","standard_user")
//     await page.type("id=password","secret_sauce");
//     await page.getByRole('button',{name:"Login"}).click()

//     const product= page.getByText("Products");
//     await expect(product).toBeVisible()

    /*const links = await page.$$('a')

    for(const link of links){

        const linktext=await link.textContent();
        console.log(linktext);
    }*/

    /*page.waitForSelector("//div[@id='inventory_container']//div//a")
    
    const products=await page.$$("//div[@id='inventory_container']//div//a")

    for(const prod of products){

        const prodname= await prod.textContent();
        console.log(prodname);
    }*/

    // await page.waitForTimeout(2000);
// })




