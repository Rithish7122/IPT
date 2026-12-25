# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> verifying dashboard after login
- Location: tests\QApractice.spec.js:190:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "/dashboard/"
Received: "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    - waiting for navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
    10 × locator resolved to <html>…</html>
       - unexpected value "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"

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
  - heading "Dashboard" [level=6]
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
      - button ""
- text: 
- paragraph: Time at Work
- separator
- img "profile picture"
- paragraph: Punched Out
- paragraph: "Punched Out: Mar 29th at 01:19 PM (GMT 7)"
- text: 0h 0m Today
- button ""
- separator
- paragraph: This Week
- paragraph: Nov 30 - Dec 06
- text: 
- paragraph: 0h 0m
- text: 
- paragraph: My Actions
- separator
- button
- paragraph: (16) Leave Requests to Approve
- button
- paragraph: (1) Pending Self Review
- text: 
- paragraph: Quick Launch
- separator
- button "Assign Leave"
- paragraph: Assign Leave
- button "Leave List"
- paragraph: Leave List
- button "Timesheets"
- paragraph: Timesheets
- button "Apply Leave"
- paragraph: Apply Leave
- button "My Leave"
- paragraph: My Leave
- button "My Timesheet"
- paragraph: My Timesheet
- text: 
- paragraph: Buzz Latest Posts
- separator
- img "No Content"
- paragraph: No Posts Added
- paragraph: Employees on Leave Today
- text: 
- separator
- img "No Content"
- paragraph: No Employees are on Leave Today
- text: 
- paragraph: Employee Distribution by Sub Unit
- separator
- list:
  - listitem: Engineering
  - listitem: Human Resources
  - listitem: Administration
  - listitem: Client Services
  - listitem: Unassigned
- text: 
- paragraph: Employee Distribution by Location
- separator
- list:
  - listitem: Texas R&D
  - listitem: New York Sales Office
  - listitem: HQ - CA, USA
  - listitem: Unassigned
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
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
  190 | test('verifying dashboard after login', async({page})=>{
  191 | 
  192 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  193 | 
  194 |     async function validlogin(){
  195 | 
  196 |         await page.locator('input[name="username"]').fill('Admin')
  197 |         await page.locator('input[type="password"]').fill('admin123')
  198 |         await page.locator('button[type="submit"]').click()
  199 |     }
  200 |     await validlogin()
  201 | 
  202 |     async function dashBoard(){
  203 | 
  204 |         await page.url()
  205 | 
> 206 |         await expect(page).toHaveURL('/dashboard/')
      |                            ^ Error: expect(page).toHaveURL(expected) failed
  207 | 
  208 |     }
  209 |     await dashBoard()
  210 | })
```