# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> verifying dashboard after login
- Location: tests\QApractice.spec.js:190:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "/dashboard/"
Received string:    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - generic:
    - complementary [ref=f1e4]:
      - navigation "Sidepanel" [ref=f1e5]:
        - generic [ref=f1e6]:
          - link [ref=f1e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f1e9]
          - text: 
        - generic [ref=f1e10]:
          - generic [ref=f1e11]:
            - generic [ref=f1e12]:
              - textbox "Search" [ref=f1e15]
              - button "" [ref=f1e16] [cursor=pointer]
            - separator [ref=f1e18]
          - list [ref=f1e19]:
            - listitem [ref=f1e20]:
              - link "Admin" [ref=f1e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f1e25]:
              - link "PIM" [ref=f1e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f1e41]:
              - link "Leave" [ref=f1e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f1e46]:
              - link "Time" [ref=f1e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f1e54]:
              - link "Recruitment" [ref=f1e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f1e62]:
              - link "My Info" [ref=f1e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f1e70]:
              - link "Performance" [ref=f1e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f1e80]:
              - link "Dashboard" [ref=f1e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
            - listitem [ref=f1e85]:
              - link "Directory" [ref=f1e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f1e90]:
              - link "Maintenance" [ref=f1e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f1e96]:
              - link "Claim" [ref=f1e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f1e105]:
              - link "Buzz" [ref=f1e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f1e110]:
      - generic [ref=f1e111]:
        - generic [ref=f1e112]:
          - text: 
          - heading "Dashboard" [level=6] [ref=f1e114]
        - link [ref=f1e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f1e117] [cursor=pointer]
        - list [ref=f1e123]:
          - listitem [ref=f1e124]:
            - generic [ref=f1e125] [cursor=pointer]:
              - img "profile picture" [ref=f1e126]
              - paragraph [ref=f1e127]: John Doe
              - generic [ref=f1e128]: 
      - navigation "Topbar Menu" [ref=f1e130]:
        - list [ref=f1e131]:
          - button "" [ref=f1e133] [cursor=pointer]
  - generic [ref=f1e135]:
    - generic [ref=f1e137]:
      - generic [ref=f1e139]:
        - generic [ref=f1e141]:
          - generic [ref=f1e142]: 
          - paragraph [ref=f1e143]: Time at Work
        - separator [ref=f1e144]
        - generic [ref=f1e146]:
          - generic [ref=f1e147]:
            - img "profile picture" [ref=f1e149]
            - generic [ref=f1e150]:
              - paragraph [ref=f1e151]: Punched Out
              - paragraph [ref=f1e152]: "Punched Out: Mar 29th at 01:19 PM (GMT 7)"
          - generic [ref=f1e153]:
            - generic [ref=f1e154]: 0h 0m Today
            - button "" [ref=f1e155] [cursor=pointer]
          - separator [ref=f1e157]
          - generic [ref=f1e158]:
            - generic [ref=f1e159]:
              - paragraph [ref=f1e160]: This Week
              - paragraph [ref=f1e161]: Nov 30 - Dec 06
            - generic [ref=f1e162]:
              - generic [ref=f1e163]: 
              - paragraph [ref=f1e164]: 0h 0m
      - generic [ref=f1e168]:
        - generic [ref=f1e170]:
          - generic [ref=f1e171]: 
          - paragraph [ref=f1e172]: My Actions
        - separator [ref=f1e173]
        - generic [ref=f1e175]:
          - img "No Content" [ref=f1e176]
          - paragraph [ref=f1e177]: No Pending Actions to Perform
      - generic [ref=f1e179]:
        - generic [ref=f1e181]:
          - generic [ref=f1e182]: 
          - paragraph [ref=f1e183]: Quick Launch
        - separator [ref=f1e184]
      - generic [ref=f1e188]:
        - generic [ref=f1e190]:
          - generic [ref=f1e191]: 
          - paragraph [ref=f1e192]: Buzz Latest Posts
        - separator [ref=f1e193]
      - generic [ref=f1e197]:
        - generic [ref=f1e198]:
          - paragraph [ref=f1e203]: Employees on Leave Today
          - generic [ref=f1e204] [cursor=pointer]: 
        - separator [ref=f1e205]
      - generic [ref=f1e209]:
        - generic [ref=f1e211]:
          - generic [ref=f1e212]: 
          - paragraph [ref=f1e213]: Employee Distribution by Sub Unit
        - separator [ref=f1e214]
      - generic [ref=f1e218]:
        - generic [ref=f1e220]:
          - generic [ref=f1e221]: 
          - paragraph [ref=f1e222]: Employee Distribution by Location
        - separator [ref=f1e223]
    - generic [ref=f1e226]:
      - paragraph [ref=f1e227]: OrangeHRM OS 5.9.1
      - paragraph [ref=f1e228]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f1e229] [cursor=pointer]:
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
  204 |         const Url= page.url('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
  205 | 
> 206 |         await expect(Url).toContain('/dashboard/')
      |                           ^ Error: expect(received).toContain(expected) // indexOf
  207 | 
  208 |     }
  209 |     await dashBoard()
  210 | })
```