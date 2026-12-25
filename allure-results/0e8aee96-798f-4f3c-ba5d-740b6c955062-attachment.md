# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> Negative login Password
- Location: tests\QApractice.spec.js:102:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  4   | //updating details of login page from  'https://qa-practice.razvanvancea.ro/auth_ecommerce.html'
  5   | 
  6   | /*test('validate login & logout page', async({page})=>{
  7   | 
  8   |     await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html')
  9   | 
  10  |     await page.locator('input[type="email"]').fill(QA_practice.login_user.username_email)
  11  | 
  12  |     await page.locator('input[type="password"]').fill(QA_practice.login_user.user_password)
  13  | 
  14  |     await page.waitForTimeout(2000)
  15  | 
  16  |     await page.locator('#submitLoginBtn').click()
  17  | 
  18  |     await page.waitForTimeout(2000)
  19  | 
  20  |     await page.getByText('Log Out').click()
  21  | 
  22  |     await page.waitForTimeout(2000)
  23  | })*/
  24  | 
  25  | /*test('registry form', async({page})=>{
  26  | 
  27  |     await page.goto('https://qa-practice.razvanvancea.ro/register.html')
  28  | 
  29  |     await page.locator('input[type="text"]').nth(0).fill(QA_practice.registry_form.first_name)
  30  | 
  31  |     await page.locator('input[type="text"]').nth(1).fill(QA_practice.registry_form.last_name)
  32  | 
  33  |     await page.locator('input[type="tel"]').fill(QA_practice.registry_form.phone_number)
  34  | 
  35  |     await page.locator('#countries_dropdown_menu').selectOption('India')
  36  | 
  37  |     await page.locator('input[type="email"]').fill(QA_practice.registry_form.email)
  38  | 
  39  |     await page.locator('input[type="password"]').fill(QA_practice.registry_form.password)
  40  | 
  41  |     await page.locator('input[type="checkbox"]').check()
  42  | 
  43  |     await page.waitForTimeout(2000)
  44  | 
  45  |     await page.locator('button[type="submit"]').click()
  46  | 
  47  |     const msg= page.locator('#message')
  48  | 
  49  |     await expect(msg).toContainText("The account has been successfully created!")
  50  | 
  51  |     await page.waitForTimeout(2000)
  52  | })*/
  53  | 
  54  | //working in buttons - checkboxes
  55  | /*test('validate the checkboxes enabled', async({page})=>{
  56  | 
  57  |     await page.goto('https://qa-practice.razvanvancea.ro/checkboxes.html')
  58  | 
  59  |     async function handleCheckboxes(){
  60  | 
  61  |         const boxes=await page.locator('input[type="checkbox"]');
  62  |         const count= await boxes.count()
  63  | 
  64  |         await expect(count).toBe(3)
  65  | 
  66  |         for(let i=0;i<count;i++){
  67  |             const checkbox=boxes.nth(i)
  68  |             if(await checkbox.isEnabled()){
  69  |                 console.log("Checkbox is Enable",i+1)
  70  |             }
  71  |         }
  72  |     }
  73  |     await handleCheckboxes()
  74  | 
  75  | })*/
  76  | 
  77  | //practicing realtime login page by automating 
  78  | // url: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login?utm_source=chatgpt.com
  79  | 
  80  | /*test('automating login page', async({page})=>{
  81  | 
  82  |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login?utm_source=chatgpt.com')
  83  | 
  84  |     async function login(){
  85  | 
  86  |         await page.getByPlaceholder('Username').fill('Admin')
  87  | 
  88  |         await page.locator('input[type="password"]').fill('admin123')
  89  | 
  90  |         await page.locator('button[type="submit"]').click()
  91  | 
  92  |         const dashboard= page.getByText('Dashboard').nth(0)
  93  | 
  94  |         await expect(dashboard).toHaveText('Dashboard')
  95  | 
  96  |         await page.waitForTimeout(2000)
  97  |     }
  98  | 
  99  |     await login()
  100 | })*/
  101 | 
  102 | test('Negative login Password', async({page})=>{
  103 | 
> 104 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
      |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  105 | 
  106 |     async function invalidPassword(){
  107 | 
  108 |         await page.locator('input[name="username"]').fill('Admin')
  109 | 
  110 |         await page.locator('input[type="password"]').fill('wrong123')
  111 | 
  112 |         await page.locator('button[type="submit"]').click()
  113 | 
  114 |         const errmsg=page.getByText('Invalid credentials')
  115 | 
  116 |         await expect(errmsg).toHaveText('Invalid credentials')
  117 |     }
  118 | 
  119 |     await invalidPassword()
  120 | })
```