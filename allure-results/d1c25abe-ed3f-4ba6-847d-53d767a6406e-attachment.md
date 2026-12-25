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
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Reset' })
Expected: visible
Error: Test timeout of 30000ms exceeded.

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Reset' }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Reset' })
  - Test timeout of 30000ms exceeded.

```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - generic:
    - complementary [ref=f2e4]:
      - navigation "Sidepanel" [ref=f2e5]:
        - generic [ref=f2e6]:
          - link [ref=f2e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f2e9]
          - text: 
        - generic [ref=f2e10]:
          - generic [ref=f2e11]:
            - generic [ref=f2e12]:
              - textbox "Search" [ref=f2e15]
              - button "" [ref=f2e16] [cursor=pointer]
            - separator [ref=f2e18]
          - list [ref=f2e19]:
            - listitem [ref=f2e20]:
              - link "Admin" [ref=f2e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f2e25]:
              - link "PIM" [ref=f2e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f2e41]:
              - link "Leave" [ref=f2e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f2e46]:
              - link "Time" [ref=f2e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f2e54]:
              - link "Recruitment" [ref=f2e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f2e62]:
              - link "My Info" [ref=f2e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f2e70]:
              - link "Performance" [ref=f2e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f2e80]:
              - link "Dashboard" [ref=f2e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
            - listitem [ref=f2e85]:
              - link "Directory" [ref=f2e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f2e90]:
              - link "Maintenance" [ref=f2e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f2e96]:
              - link "Claim" [ref=f2e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f2e105]:
              - link "Buzz" [ref=f2e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f2e110]:
      - generic [ref=f2e111]:
        - generic [ref=f2e112]:
          - text: 
          - generic [ref=f2e113]:
            - heading "Admin" [level=6] [ref=f2e114]
            - heading "/ User Management" [level=6] [ref=f2e115]
        - link [ref=f2e117]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f2e118] [cursor=pointer]
        - list [ref=f2e124]:
          - listitem [ref=f2e125]:
            - generic [ref=f2e126] [cursor=pointer]:
              - img "profile picture" [ref=f2e127]
              - paragraph [ref=f2e128]: manda user
              - generic [ref=f2e129]: 
      - navigation "Topbar Menu" [ref=f2e131]:
        - list [ref=f2e132]:
          - listitem [ref=f2e133] [cursor=pointer]:
            - generic [ref=f2e134]:
              - text: User Management
              - generic [ref=f2e135]: 
          - listitem [ref=f2e136] [cursor=pointer]:
            - generic [ref=f2e137]:
              - text: Job
              - generic [ref=f2e138]: 
          - listitem [ref=f2e139] [cursor=pointer]:
            - generic [ref=f2e140]:
              - text: Organization
              - generic [ref=f2e141]: 
          - listitem [ref=f2e142] [cursor=pointer]:
            - generic [ref=f2e143]:
              - text: Qualifications
              - generic [ref=f2e144]: 
          - listitem [ref=f2e145] [cursor=pointer]:
            - link "Nationalities" [ref=f2e146]:
              - /url: "#"
          - listitem [ref=f2e147] [cursor=pointer]:
            - link "Corporate Branding" [ref=f2e148]:
              - /url: "#"
          - listitem [ref=f2e149] [cursor=pointer]:
            - generic [ref=f2e150]:
              - text: Configuration
              - generic [ref=f2e151]: 
          - button "" [ref=f2e153] [cursor=pointer]
  - generic [ref=f2e155]:
    - generic [ref=f2e157]:
      - generic [ref=f2e158]:
        - generic [ref=f2e159]:
          - heading "System Users" [level=5] [ref=f2e161]
          - button "" [ref=f2e164] [cursor=pointer]
        - separator [ref=f2e166]
        - generic [ref=f2e168]:
          - generic [ref=f2e170]:
            - generic [ref=f2e172]:
              - generic [ref=f2e173]: Username
              - textbox [ref=f2e176]
            - generic [ref=f2e178]:
              - generic [ref=f2e179]: User Role
              - generic [ref=f2e183] [cursor=pointer]:
                - generic [ref=f2e184]: "-- Select --"
                - generic [ref=f2e185]: 
            - generic [ref=f2e188]:
              - generic [ref=f2e189]: Employee Name
              - textbox "Type for hints..." [ref=f2e194]
            - generic [ref=f2e196]:
              - generic [ref=f2e197]: Status
              - generic [ref=f2e201] [cursor=pointer]:
                - generic [ref=f2e202]: "-- Select --"
                - generic [ref=f2e203]: 
          - separator [ref=f2e205]
          - generic [ref=f2e206]:
            - button "Reset" [ref=f2e207] [cursor=pointer]
            - button "Search" [ref=f2e208] [cursor=pointer]
      - generic [ref=f2e209]:
        - button " Add" [ref=f2e211] [cursor=pointer]:
          - generic [ref=f2e212]: 
          - text: Add
        - table [ref=f2e214]
    - generic [ref=f2e219]:
      - paragraph [ref=f2e220]: OrangeHRM OS 5.9.1
      - paragraph [ref=f2e221]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f2e222] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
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
> 258 |         await expect(reset).toBeVisible()
      |                             ^ Error: expect(locator).toBeVisible() failed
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