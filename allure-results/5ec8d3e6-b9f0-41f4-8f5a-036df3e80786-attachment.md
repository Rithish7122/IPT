# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> automating login page
- Location: tests\QApractice.spec.js:80:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'submit' })

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [ref=e23]: Admin
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [active] [ref=e30]: admin123
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.9.1
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | import QA_practice from '../test-data/QA_practice.json';
  3  | 
  4  | //updating details of login page from  'https://qa-practice.razvanvancea.ro/auth_ecommerce.html'
  5  | 
  6  | /*test('validate login & logout page', async({page})=>{
  7  | 
  8  |     await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
  9  | 
  10 |     await page.locator('input[type="email"]').fill(QA_practice.login_user.username_email)
  11 | 
  12 |     await page.locator('input[type="password"]').fill(QA_practice.login_user.user_password)
  13 | 
  14 |     await page.waitForTimeout(2000)
  15 | 
  16 |     await page.locator('#submitLoginBtn').click()
  17 | 
  18 |     await page.waitForTimeout(2000)
  19 | 
  20 |     await page.getByText('Log Out').click()
  21 | 
  22 |     await page.waitForTimeout(2000)
  23 | })*/
  24 | 
  25 | /*test('registry form', async({page})=>{
  26 | 
  27 |     await page.goto('https://qa-practice.razvanvancea.ro/register.html')
  28 | 
  29 |     await page.locator('input[type="text"]').nth(0).fill(QA_practice.registry_form.first_name)
  30 | 
  31 |     await page.locator('input[type="text"]').nth(1).fill(QA_practice.registry_form.last_name)
  32 | 
  33 |     await page.locator('input[type="tel"]').fill(QA_practice.registry_form.phone_number)
  34 | 
  35 |     await page.locator('#countries_dropdown_menu').selectOption('India')
  36 | 
  37 |     await page.locator('input[type="email"]').fill(QA_practice.registry_form.email)
  38 | 
  39 |     await page.locator('input[type="password"]').fill(QA_practice.registry_form.password)
  40 | 
  41 |     await page.locator('input[type="checkbox"]').check()
  42 | 
  43 |     await page.waitForTimeout(2000)
  44 | 
  45 |     await page.locator('button[type="submit"]').click()
  46 | 
  47 |     const msg= page.locator('#message')
  48 | 
  49 |     await expect(msg).toContainText("The account has been successfully created!")
  50 | 
  51 |     await page.waitForTimeout(2000)
  52 | })*/
  53 | 
  54 | //working in buttons - checkboxes
  55 | /*test('validate the checkboxes enabled', async({page})=>{
  56 | 
  57 |     await page.goto('https://qa-practice.razvanvancea.ro/checkboxes.html')
  58 | 
  59 |     async function handleCheckboxes(){
  60 | 
  61 |         const boxes=await page.locator('input[type="checkbox"]');
  62 |         const count= await boxes.count()
  63 | 
  64 |         await expect(count).toBe(3)
  65 | 
  66 |         for(let i=0;i<count;i++){
  67 |             const checkbox=boxes.nth(i)
  68 |             if(await checkbox.isEnabled()){
  69 |                 console.log("Checkbox is Enable",i+1)
  70 |             }
  71 |         }
  72 |     }
  73 |     await handleCheckboxes()
  74 | 
  75 | })*/
  76 | 
  77 | //practicing realtime login page by automating 
  78 | // url: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login?utm_source=chatgpt.com
  79 | 
  80 | test('automating login page', async({page})=>{
  81 | 
  82 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login?utm_source=chatgpt.com')
  83 | 
  84 |     async function login(){
  85 | 
  86 |         await page.getByPlaceholder('Username').fill('Admin')
  87 | 
  88 |         await page.locator('input[type="password"]').fill('admin123')
  89 | 
> 90 |         await page.getByRole('button',{name:'submit'}).click()
     |                                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  91 | 
  92 |         await page.waitForTimeout(2000)
  93 |     }
  94 | 
  95 |     await login()
  96 | })
  97 | 
```