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
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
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
  149 | /*test('validating with username only', async({page})=>{
  150 | 
  151 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  152 | 
  153 |     async function usernameOnly(){
  154 | 
  155 |         await page.locator('input[name="username"]').fill('Admin')
  156 | 
  157 |         await page.locator('input[type="password"]').fill('')
  158 | 
  159 |         await page.locator('button[type="submit"]').click()
  160 | 
  161 |         const errmsg= page.getByText('Required')
  162 | 
  163 |         await expect(errmsg).toHaveCount(1)
  164 |         await expect(errmsg).toBeVisible()
  165 |         await expect(errmsg).toHaveText('Required')
  166 |     }
  167 |     
  168 |     await usernameOnly()
  169 | })*/
  170 | 
  171 | /*test('validating with password only', async({page})=>{
  172 | 
  173 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  174 | 
  175 |     async function passwordOnly(){
  176 | 
  177 |         await page.locator('input[type="password"]').fill('admin123')
  178 | 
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
> 225 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
      |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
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
  237 |     async function adminMenu(){
  238 | 
  239 |         await page.getByText('Admin').first().click()
  240 | 
  241 |         // await expect(page).toHaveURL(/admin/)
  242 | 
  243 |         const heading=await page.getByText('System Users')
  244 |         
  245 |         await expect(heading).toBeVisible()
  246 | 
  247 |         const username= page.locator('.oxd-input.oxd-input--active').nth(1)
  248 |         
  249 |         await expect(username).toBeEnabled()
  250 |         await expect(username).toBeVisible()
  251 | 
  252 |         const search=page.locator('button[type="submit"]')
  253 | 
  254 |         await expect(search).toBeVisible()
  255 | 
  256 |         const reset=page.getByRole('button',{name:'Reset'})
  257 | 
  258 |         await expect(reset).toBeVisible()
  259 | 
  260 |     }
  261 |     await adminMenu()
  262 | 
  263 |     async function existingUser(){
  264 | 
  265 |         await page.locator('.oxd-input.oxd-input--active').nth(1).fill('Admin')
  266 | 
  267 |         await page.locator('button[type="submit"]').click()
  268 | 
  269 |     }
  270 |     await existingUser()
  271 | 
  272 |     async function employeeTable(){
  273 | 
  274 |         const hrmtable=await page.locator('.orangehrm-container')
  275 | 
  276 |         //total number of rows and columns
  277 |         const rows= await page.hrmtable('div.oxd-table-body div.oxd-table-card').all()
  278 |         console.log('No of rows:',await rows.count())
  279 | 
  280 |     }
  281 |     await employeeTable()
  282 | })
```