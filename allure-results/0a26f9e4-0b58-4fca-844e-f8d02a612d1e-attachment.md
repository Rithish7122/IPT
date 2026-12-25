# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> validating with username only
- Location: tests\QApractice.spec.js:149:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[type="submit"]')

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
            - textbox "Password" [active] [ref=e30]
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
  102 | /*test('Negative login Password', async({page})=>{
  103 | 
  104 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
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
  116 |         await expect(errmsg).toBeVisible()
  117 | 
  118 |         await expect(errmsg).toHaveText('Invalid credentials')
  119 |     }
  120 | 
  121 |     await invalidPassword()
  122 | })*/
  123 | 
  124 | /*test('blank creditials in login page', async({page})=>{
  125 | 
  126 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  127 | 
  128 |     async function blankLogin(){
  129 | 
  130 |         await page.locator('input[name="username"]').fill('')
  131 | 
  132 |         await page.locator('input[type="password"]').fill('')
  133 | 
  134 |         await page.locator('button[type="submit"]').click()
  135 | 
  136 |         const errusername=page.getByText('Required').nth(0)
  137 |         const errpassword=page.getByText('Required').nth(1)
  138 | 
  139 |         await expect(errusername).toBeVisible()
  140 |         await expect(errpassword).toBeVisible()
  141 | 
  142 |         await expect(errusername).toHaveText('Required')
  143 |         await expect(errpassword).toHaveText('Required')
  144 |     }
  145 | 
  146 |     await blankLogin()
  147 | })*/
  148 | 
  149 | test('validating with username only', async({page})=>{
  150 | 
  151 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  152 | 
  153 |     async function usernameOnly(){
  154 | 
  155 |         await page.locator('input[name="username"]').fill('Admin')
  156 | 
  157 |         await page.locator('input[type="password"]').fill('')
  158 | 
> 159 |         await page.locator('input[type="submit"]').click()
      |                                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
  160 | 
  161 |         const errmsg= page.getByText('Required')
  162 | 
  163 |         await expect(errmsg).toBeVisible()
  164 |         await expect(errmsg).toHaveText('Required')
  165 |     }
  166 |     
  167 |     await usernameOnly()
  168 | 
  169 | })
```