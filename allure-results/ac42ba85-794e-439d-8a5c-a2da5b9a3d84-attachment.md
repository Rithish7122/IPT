# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> Verify admin module navigation
- Location: tests\QApractice.spec.js:223:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTitle('System Users')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByTitle('System Users') with timeout 5000ms
  - waiting for getByTitle('System Users')

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "Admin" [level=6]
  - heading "/ User Management" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: John Doe
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: User Management 
      - listitem: Job 
      - listitem: Organization 
      - listitem: Qualifications 
      - listitem:
        - link "Nationalities":
          - /url: "#"
      - listitem:
        - link "Corporate Branding":
          - /url: "#"
      - listitem: Configuration 
      - button ""
- heading "System Users" [level=5]
- button ""
- separator
- text: Username
- textbox
- text: User Role -- Select --  Employee Name
- textbox "Type for hints..."
- text: Status -- Select -- 
- separator
- button "Reset"
- button "Search"
- button " Add"
- separator
- text: (138) Records Found
- table:
  - rowgroup:
    - row " Username  User Role  Employee Name  Status  Actions":
      - columnheader "":
        - checkbox ""
        - text: 
      - columnheader "Username "
      - columnheader "User Role "
      - columnheader "Employee Name "
      - columnheader "Status "
      - columnheader "Actions"
  - rowgroup:
    - row " Admin Admin John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Admin"
      - cell "Admin"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " adminBeer Admin Buck Beer Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "adminBeer"
      - cell "Admin"
      - cell "Buck Beer"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " amelia.brown.1796573393090 ESS A8DCo 010Z Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "amelia.brown.1796573393090"
      - cell "ESS"
      - cell "A8DCo 010Z"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani1565 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani1565"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani3106 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani3106"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani4688 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani4688"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani5886 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani5886"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani6369 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani6369"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani8121 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani8121"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani8155 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani8155"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Bharani8460 ESS Bharani c Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Bharani8460"
      - cell "ESS"
      - cell "Bharani c"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " ess_johnDoe ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ess_johnDoe"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " FMLName ESS Qwerty LName Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "FMLName"
      - cell "ESS"
      - cell "Qwerty LName"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " FMLName1 ESS FName LName Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "FMLName1"
      - cell "ESS"
      - cell "FName LName"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Geeta ESS Geeta M Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Geeta"
      - cell "ESS"
      - cell "Geeta M"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " Jobinsam@6742 ESS Jobin Sam Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "Jobinsam@6742"
      - cell "ESS"
      - cell "Jobin Sam"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " johndoe1796402167905 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "johndoe1796402167905"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " johndoe1796573502962 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "johndoe1796573502962"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " johndoe1796573528590 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "johndoe1796573528590"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " johndoe1796573564833 ESS John Doe Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "johndoe1796573564833"
      - cell "ESS"
      - cell "John Doe"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv0508194020 ESS Auto NV0508194020 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv0508194020"
      - cell "ESS"
      - cell "Auto NV0508194020"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv0508204472 ESS Auto NV0508204472 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv0508204472"
      - cell "ESS"
      - cell "Auto NV0508204472"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv0508308594 ESS Auto NV0508308594 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv0508308594"
      - cell "ESS"
      - cell "Auto NV0508308594"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv0841058545 ESS Auto NV0841058545 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv0841058545"
      - cell "ESS"
      - cell "Auto NV0841058545"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv0868025973 ESS Auto NV0868025973 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv0868025973"
      - cell "ESS"
      - cell "Auto NV0868025973"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1157385947 ESS Auto NV1157385947 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1157385947"
      - cell "ESS"
      - cell "Auto NV1157385947"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1195859380 ESS Auto NV1195859380 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1195859380"
      - cell "ESS"
      - cell "Auto NV1195859380"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1200529878 ESS Auto NV1200529878 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1200529878"
      - cell "ESS"
      - cell "Auto NV1200529878"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1490793624 ESS Auto NV1490793624 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1490793624"
      - cell "ESS"
      - cell "Auto NV1490793624"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1513144270 ESS Auto NV1513144270 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1513144270"
      - cell "ESS"
      - cell "Auto NV1513144270"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1526323900 ESS Auto NV1526323900 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1526323900"
      - cell "ESS"
      - cell "Auto NV1526323900"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1805766101 ESS Auto NV1805766101 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1805766101"
      - cell "ESS"
      - cell "Auto NV1805766101"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1817260166 ESS Auto NV1817260166 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1817260166"
      - cell "ESS"
      - cell "Auto NV1817260166"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv1841347694 ESS Auto NV1841347694 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv1841347694"
      - cell "ESS"
      - cell "Auto NV1841347694"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv2144570049 ESS Auto NV2144570049 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv2144570049"
      - cell "ESS"
      - cell "Auto NV2144570049"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv2198023011 ESS Auto NV2198023011 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv2198023011"
      - cell "ESS"
      - cell "Auto NV2198023011"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv2215556768 ESS Auto NV2215556768 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv2215556768"
      - cell "ESS"
      - cell "Auto NV2215556768"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv2469972223 ESS Auto NV2469972223 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv2469972223"
      - cell "ESS"
      - cell "Auto NV2469972223"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv2507641392 ESS Auto NV2507641392 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv2507641392"
      - cell "ESS"
      - cell "Auto NV2507641392"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv2790987405 ESS Auto NV2790987405 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv2790987405"
      - cell "ESS"
      - cell "Auto NV2790987405"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3081576280 ESS Auto NV3081576280 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3081576280"
      - cell "ESS"
      - cell "Auto NV3081576280"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3085501609 ESS Auto NV3085501609 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3085501609"
      - cell "ESS"
      - cell "Auto NV3085501609"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3112997415 ESS Auto NV3112997415 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3112997415"
      - cell "ESS"
      - cell "Auto NV3112997415"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3123715404 ESS Auto NV3123715404 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3123715404"
      - cell "ESS"
      - cell "Auto NV3123715404"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3187416879 ESS Auto NV3187416879 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3187416879"
      - cell "ESS"
      - cell "Auto NV3187416879"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3449133904 ESS Auto NV3449133904 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3449133904"
      - cell "ESS"
      - cell "Auto NV3449133904"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3511877402 ESS Auto NV3511877402 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3511877402"
      - cell "ESS"
      - cell "Auto NV3511877402"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3537289975 ESS Auto NV3537289975 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3537289975"
      - cell "ESS"
      - cell "Auto NV3537289975"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3723729570 ESS Auto NV3723729570 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3723729570"
      - cell "ESS"
      - cell "Auto NV3723729570"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
    - row " nv3789539154 ESS Auto NV3789539154 Enabled  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "nv3789539154"
      - cell "ESS"
      - cell "Auto NV3789539154"
      - cell "Enabled"
      - cell " ":
        - button ""
        - button ""
- navigation "Pagination Navigation":
  - list:
    - listitem:
      - button "1"
    - listitem:
      - button "2"
    - listitem:
      - button "3"
    - listitem:
      - button ""
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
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
  225 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  226 |     
  227 |     async function validlogin(){
  228 | 
  229 |         await page.locator('input[name="username"]').fill('Admin')
  230 |         await page.locator('input[type="password"]').fill('admin123')
  231 |         await page.locator('button[type="submit"]').click()
  232 | 
  233 |         await expect(page).toHaveURL(/dashboard/)
  234 |     }
  235 |     await validlogin()
  236 | 
  237 |     async function adminMenu(){
  238 | 
  239 |         await page.getByRole('link',{name:'Admin'}).click()
  240 | 
  241 |         await expect(page).toHaveURL(/admin/)
  242 | 
  243 |         const heading=await page.getByTitle('System Users')
  244 |         
> 245 |         await expect(heading).toBeVisible()
      |                               ^ Error: expect(locator).toBeVisible() failed
  246 | 
  247 | 
  248 |     }
  249 |     await adminMenu()
  250 | })
```