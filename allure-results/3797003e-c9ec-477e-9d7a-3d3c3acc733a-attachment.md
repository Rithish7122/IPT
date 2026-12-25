# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> Verify admin module navigation
- Location: tests\QApractice.spec.js:223:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
TypeError: page.hrmtable is not a function
```

# Test source

```ts
  179 |         await page.locator('button[type="submit"]').click()
  180 | 
  181 |         const errmsg= page.getByText('Required')
  182 | 
  183 |         await expect(errmsg).toHaveCount(1)
  184 |         await expect(errmsg).toBeVisible()
  185 |         await expect(errmsg).toHaveText('Required')    
  186 |     }
  187 |     await passwordOnly()
  188 | })*/
  189 | 
  190 | /*test('verifying dashboard after login', async({page})=>{
  191 | 
  192 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  193 | 
  194 |     async function validlogin(){
  195 | 
  196 |         await page.locator('input[name="username"]').fill('Admin')
  197 |         await page.locator('input[type="password"]').fill('admin123')
  198 |         await page.locator('button[type="submit"]').click()
  199 | 
  200 |         await expect(page).toHaveURL(/dashboard/)
  201 |     }
  202 |     await validlogin()
  203 | 
  204 |     async function dashBoard(){
  205 | 
  206 |         const heading= page.getByText('Dashboard').first()
  207 | 
  208 |         const admin=page.getByRole('link',{name:'Admin'})
  209 | 
  210 |         const pim=page.getByRole('link',{name:'PIM'})
  211 | 
  212 |         const leave=page.getByRole('link',{name:'Leave'})
  213 | 
  214 |         await expect(heading).toBeVisible()
  215 |         await expect(admin).toBeVisible()
  216 |         await expect(pim).toBeVisible()
  217 |         await expect(leave).toBeVisible()
  218 |         
  219 |     }
  220 |     await dashBoard()
  221 | })*/
  222 | 
  223 | test('Verify admin module navigation', async({page})=>{
  224 | 
  225 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  226 |     
  227 |     async function validlogin(){
  228 | 
  229 |         await page.locator('input[name="username"]').fill('Admin')
  230 |         await page.locator('input[type="password"]').fill('admin123')
  231 |         await page.locator('button[type="submit"]').click()
  232 | 
  233 |         // await expect(page).toHaveURL(/dashboard/)
  234 |     }
  235 |     await validlogin()
  236 | 
  237 |     await page.getByText('Admin').first().click()
  238 | 
  239 |     /*async function adminMenu(){
  240 | 
  241 |         await page.getByText('Admin').click()
  242 | 
  243 |         // await expect(page).toHaveURL(/admin/)
  244 | 
  245 |         const heading=await page.getByText('System Users')
  246 |         
  247 |         // await expect(heading).toBeVisible()
  248 | 
  249 |         const username= page.locator('.oxd-input.oxd-input--active').nth(1)
  250 |         
  251 |         // await expect(username).toBeEnabled()
  252 |         // await expect(username).toBeVisible()
  253 | 
  254 |         const search=page.locator('button[type="submit"]')
  255 | 
  256 |         // await expect(search).toBeVisible()
  257 | 
  258 |         const reset=page.getByRole('button',{name:'Reset'})
  259 | 
  260 |         // await expect(reset).toBeVisible()
  261 | 
  262 |     }
  263 |     await adminMenu()*/
  264 | 
  265 |     // async function existingUser(){
  266 | 
  267 |     //     await page.locator('.oxd-input.oxd-input--active').nth(1).fill('Admin')
  268 | 
  269 |     //     await page.locator('button[type="submit"]').click()
  270 | 
  271 |     // }
  272 |     // await existingUser()
  273 | 
  274 |     async function employeeTable(){
  275 | 
  276 |         const hrmtable=await page.locator('.orangehrm-container')
  277 | 
  278 |         //total number of rows and columns
> 279 |         const rows= await page.hrmtable('div.oxd-table-body div.oxd-table-card').all()
      |                                ^ TypeError: page.hrmtable is not a function
  280 |         console.log('No of rows:',await rows.count())
  281 | 
  282 |     }
  283 |     await employeeTable()
  284 | })
```