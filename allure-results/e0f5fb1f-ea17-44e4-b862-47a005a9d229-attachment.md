# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> validate login page
- Location: tests\QApractice.spec.js:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'button' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - heading [level=3] [ref=e5]:
      - link "QA Practice" [ref=e6] [cursor=pointer]:
        - /url: /
    - list [ref=e7]:
      - listitem [ref=e8]:
        - link "Ecommerce - Login, Add to Cart, Submit order, Logout" [ref=e9] [cursor=pointer]:
          - /url: auth_ecommerce.html
      - listitem [ref=e10]:
        - link "Spot the BUGS CHALLENGE" [ref=e11] [cursor=pointer]:
          - /url: bugs-form.html
      - listitem [ref=e12]:
        - link "GraphQL Testing" [ref=e13] [cursor=pointer]:
          - /url: graphql-testing.html
      - listitem [ref=e14]:
        - link "API Testing" [ref=e15] [cursor=pointer]:
          - /url: api-testing.html
      - listitem [ref=e16]:
        - link "Products List - Shop" [ref=e17] [cursor=pointer]:
          - /url: products_list.html
      - listitem [ref=e18]:
        - link "Intercept API Request" [ref=e19] [cursor=pointer]:
          - /url: fetch-api.html
      - listitem [ref=e20]:
        - link "Visual Testing - GIF Page" [ref=e21] [cursor=pointer]:
          - /url: visual.html
      - listitem [ref=e22]:
        - link "Forms" [ref=e23] [cursor=pointer]:
          - /url: "#homeSubmenu"
      - listitem [ref=e24]:
        - link "Buttons" [ref=e25] [cursor=pointer]:
          - /url: "#pageSubmenu"
      - listitem [ref=e26]:
        - link "New Tab / Window" [ref=e27] [cursor=pointer]:
          - /url: "#browserSubmenu"
      - listitem [ref=e28]:
        - link "Actions" [ref=e29] [cursor=pointer]:
          - /url: "#actionsSubmenu"
      - listitem [ref=e30]:
        - link "Dropdowns" [ref=e31] [cursor=pointer]:
          - /url: dropdowns.html
      - listitem [ref=e32]:
        - link "Iframes" [ref=e33] [cursor=pointer]:
          - /url: iframe.html
      - listitem [ref=e34]:
        - link "Alerts" [ref=e35] [cursor=pointer]:
          - /url: alerts.html
      - listitem [ref=e36]:
        - link "File Upload" [ref=e37] [cursor=pointer]:
          - /url: file-upload.html
      - listitem [ref=e38]:
        - link "Tables" [ref=e39] [cursor=pointer]:
          - /url: web-table.html
      - listitem [ref=e40]:
        - link "Date Pickers" [ref=e41] [cursor=pointer]:
          - /url: calendar.html
      - listitem [ref=e42]:
        - link "Loader" [ref=e43] [cursor=pointer]:
          - /url: loader.html
      - listitem [ref=e44]:
        - link "Pagination" [ref=e45] [cursor=pointer]:
          - /url: pagination.html
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "RV - Website" [ref=e48] [cursor=pointer]:
          - /url: https://razvanvancea.ro/
      - listitem [ref=e49]:
        - link "Let's connect - LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/razvanvancea/
      - listitem [ref=e51]:
        - link "Learn with RV - YouTube" [ref=e52] [cursor=pointer]:
          - /url: https://youtube.com/learnwithrv
  - generic [ref=e53]:
    - navigation [ref=e54]:
      - generic [ref=e55]:
        - button [ref=e56] [cursor=pointer]
        - list [ref=e61]:
          - listitem [ref=e62]:
            - link "Home" [ref=e63] [cursor=pointer]:
              - /url: index.html
          - listitem [ref=e64]:
            - link "Contact" [ref=e65] [cursor=pointer]:
              - /url: contact-us.html
          - listitem [ref=e66]:
            - link "Log Out" [ref=e67] [cursor=pointer]:
              - /url: auth_ecommerce.html
    - generic [ref=e68]:
      - generic [ref=e69]:
        - heading "SHOPPING CART" [level=2] [ref=e70]
        - generic [ref=e71]:
          - generic [ref=e72]: ITEM
          - generic [ref=e73]: PRICE
          - generic [ref=e74]: QUANTITY
        - generic [ref=e75]:
          - strong [ref=e76]: Total
          - text: $0
        - button "PROCEED TO CHECKOUT" [ref=e77] [cursor=pointer]
      - generic [ref=e78]:
        - generic [ref=e79]:
          - generic [ref=e80]:
            - generic [ref=e81]: Essence Mascara Lash Princess
            - generic [ref=e82]:
              - generic [ref=e83]: $9.99
              - button "ADD TO CART" [ref=e84] [cursor=pointer]
          - generic [ref=e85]:
            - generic [ref=e86]: Eyeshadow Palette with Mirror
            - generic [ref=e87]:
              - generic [ref=e88]: $19.99
              - button "ADD TO CART" [ref=e89] [cursor=pointer]
          - generic [ref=e90]:
            - generic [ref=e91]: Powder Canister
            - generic [ref=e92]:
              - generic [ref=e93]: $14.99
              - button "ADD TO CART" [ref=e94] [cursor=pointer]
          - generic [ref=e95]:
            - generic [ref=e96]: Red Lipstick
            - generic [ref=e97]:
              - generic [ref=e98]: $12.99
              - button "ADD TO CART" [ref=e99] [cursor=pointer]
          - generic [ref=e100]:
            - generic [ref=e101]: Red Nail Polish
            - generic [ref=e102]:
              - generic [ref=e103]: $8.99
              - button "ADD TO CART" [ref=e104] [cursor=pointer]
          - generic [ref=e105]:
            - generic [ref=e106]: Calvin Klein CK One
            - generic [ref=e107]:
              - generic [ref=e108]: $49.99
              - button "ADD TO CART" [ref=e109] [cursor=pointer]
          - generic [ref=e110]:
            - generic [ref=e111]: Chanel Coco Noir Eau De
            - generic [ref=e112]:
              - generic [ref=e113]: $129.99
              - button "ADD TO CART" [ref=e114] [cursor=pointer]
          - generic [ref=e115]:
            - generic [ref=e116]: Dior J'adore
            - generic [ref=e117]:
              - generic [ref=e118]: $89.99
              - button "ADD TO CART" [ref=e119] [cursor=pointer]
          - generic [ref=e120]:
            - generic [ref=e121]: Dolce Shine Eau de
            - generic [ref=e122]:
              - generic [ref=e123]: $69.99
              - button "ADD TO CART" [ref=e124] [cursor=pointer]
          - generic [ref=e125]:
            - generic [ref=e126]: Gucci Bloom Eau de
            - generic [ref=e127]:
              - generic [ref=e128]: $79.99
              - button "ADD TO CART" [ref=e129] [cursor=pointer]
        - navigation "Product pages" [ref=e131]:
          - button "← Prev" [disabled] [ref=e132]
          - button "1"
          - button "2" [ref=e133] [cursor=pointer]
          - button "3" [ref=e134] [cursor=pointer]
          - button "4" [ref=e135] [cursor=pointer]
          - button "5" [ref=e136] [cursor=pointer]
          - button "6" [ref=e137] [cursor=pointer]
          - button "7" [ref=e138] [cursor=pointer]
          - button "8" [ref=e139] [cursor=pointer]
          - button "9" [ref=e140] [cursor=pointer]
          - button "10" [ref=e141] [cursor=pointer]
          - button "11" [ref=e142] [cursor=pointer]
          - button "12" [ref=e143] [cursor=pointer]
          - button "13" [ref=e144] [cursor=pointer]
          - button "14" [ref=e145] [cursor=pointer]
          - button "15" [ref=e146] [cursor=pointer]
          - button "16" [ref=e147] [cursor=pointer]
          - button "17" [ref=e148] [cursor=pointer]
          - button "18" [ref=e149] [cursor=pointer]
          - button "19" [ref=e150] [cursor=pointer]
          - button "20" [ref=e151] [cursor=pointer]
          - button "Next →" [ref=e152] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | import QA_practice from '../test-data/QA_practice.json';
  3  | 
  4  | //updating details of login page from  'https://qa-practice.razvanvancea.ro/auth_ecommerce.html'
  5  | 
  6  | test('validate login page', async({page})=>{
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
> 20 |     await page.getByRole('button',{name:"button"}).click()
     |                                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
  21 | 
  22 |     await page.getByText('Log Out').click()
  23 | 
  24 |     await page.waitForTimeout(2000)
  25 | })
```