import {test, expect} from '@playwright/test';

// test('website', async({page})=>{
//     await page.goto('https://www.google.com/');
//     // console.log(await page.title());
//     await expect(page).toHaveTitle("Google");    
// })

// test('login', async({page})=>{
//     await page.goto('https://practicetestautomation.com/practice-test-login/');
//     await page.locator('#username').fill("student");
//     await page.locator('#password').fill("Password123");
//     await page.locator('#submit').click()
//     await expect(page.locator('h1')).toHaveText("Logged In Successfully")
//     await page.waitForTimeout(3000);
// })

// test('amazon', async({page})=>{
//     await page.goto('https://www.amazon.in/');
//     await page.locator('#twotabsearchtextbox').fill('laptop');
//     await page.locator('#nav-search-submit-button').click();
//     await expect(page).toHaveTitle('Amazon.in : laptop');
// })

// test('playlab', async({page})=>{
//     await page.goto('https://playwrightlab.github.io/');
//     await page.locator('#fullName').fill('Rithish');
//     await page.locator('#email').fill('rithish@gmail.com');
//     await page.locator('#password').fill('qwertyui');
//     await page.locator('#phone').fill('1234567890')
//     await page.keyboard.press('ArrowDown');
//     await page.locator('#dob').fill('1999-07-26');
    //multiple ways for handling dropdown
    //option 1
    // await page.locator('#country').selectOption({label:'Australia'}); //by label / visible text
    // option 2
    // await page.locator('#country').selectOption('Australia');  //visible text 
    //option 3
    // await page.locator('#country').selectOption({value:'ca'}); // locating by value attribute
    // option 4
    // await page.locator('#country').selectOption({index:4});  // locating by index value
    //option 5
    // await page.selectOption("#country",'Australia');  // using only selectoption wihtout locator 
    //option 6
    //when select option is not code in inspect we can use looping option by validate the value in arrays
    // const options = await page.$$('#country option')  // by $$ we can make the value into array
    // for(const option of options){
    //     let value = await option.textContent()
    //     if(value.includes('Japan'))
    //     {
    //         await page.selectOption("#country",value);
    //         break;
    //     }
    // }
//     await page.locator("#radioMale").click()
//     await page.locator("#checkJs").click()
//     await page.locator("#checkPython").click()
//     await page.keyboard.press('ArrowDown');
//     await page.keyboard.press('ArrowDown');
//     await page.locator("#bio").fill("Im good at javascript.")
//     await page.locator("#terms").click()
//     await page.getByRole('button',{name:"submit"}).click()
//     await page.waitForTimeout(3000);
// })



// test('saucedemo login', async({page})=>{
//     await page.goto('https://www.saucedemo.com/');
//     await page.locator('#user-name').fill('standard_user');
//     await page.locator('#password').fill('secret_sauce');
//     await page.getByRole('button',{name:"Login"}).click()
//     await page.getByRole('button',{name:"Open Menu"}).click()
//     await page.locator("#logout_sidebar_link").click();
//     await page.waitForTimeout(2000);
// })



import users from '../test-data/users.json';
test('saucedemo login',async({page})=>{
    for(let i=1;i<=5;i++){
        console.log(`Running test :${i}`);
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(users.validUser.username);
        await page.locator('#password').fill(users.validUser.password);
        await page.getByRole('button',{name:"Login"}).click()

        const products=page.getByText('Products');
        if(await products.isVisible()){
            console.log(`Login successful - test run ${i}`);
        }else{
            console.log(`Login Failed - test run ${i}`);
        }

        await expect(products).toBeVisible();

        await page.getByRole('button',{name:"Open Menu"}).click()
        await page.locator("#logout_sidebar_link").click();
    }
})
