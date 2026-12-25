# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: xpath.spec.js >> find prod name and highest rating
- Location: tests\xpath.spec.js:52:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Search Amazon.in')
    - waiting for "https://www.amazon.in/" navigation to finish...
    - navigated to "https://www.amazon.in/"

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - generic [ref=f1e3]:
    - heading "Click the button below to continue shopping" [level=4] [ref=f1e9]
    - button "Continue shopping" [ref=f1e18] [cursor=pointer]
  - generic [ref=f1e21]:
    - link "Conditions of Use & Sale" [ref=f1e22] [cursor=pointer]:
      - /url: https://www.amazon.in/gp/help/customer/display.html/ref=footer_cou?ie=UTF8&nodeId=200545940
    - link "Privacy Notice" [ref=f1e23] [cursor=pointer]:
      - /url: https://www.amazon.in/gp/help/customer/display.html/ref=footer_privacy?ie=UTF8&nodeId=200534380
  - generic [ref=f1e24]: © 1996-2025, Amazon.com, Inc. or its affiliates
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { Agent } from 'node:http'
  3  | 
  4  | test('product count ', async({page})=>{
  5  | 
  6  |     await page.goto('https://www.myntra.com/boy-tshirts')
  7  | 
  8  |     //total no of products 50
  9  |     const product_count=await page.locator('//ul[@class="results-base"]/li[@class="product-base"]')
  10 |     console.log('No of products:',await product_count.count())
  11 | 
  12 |     //min price from 50 products
  13 |     async function lowestPrice(page){
  14 |     const nondiscountprice=await page.locator('//ul[@class="results-base"]/li[@class="product-base"]//div[@class="product-price"]/span[@class="product-discountedPrice" or not(@class)]')
  15 |     const M=nondiscountprice.allInnerTexts()
  16 |     const Mprice=(await M).map(q=>{
  17 |         return Number(q.match(/Rs\.\s*(\d+)/)[1])
  18 |     })
  19 |     console.log("All price:",await Mprice)
  20 |     const minprice=Math.min(...Mprice)
  21 |     console.log("Lowest price:",minprice)
  22 |     return {Mprice,minprice};
  23 | }
  24 |     //product name of the min price
  25 |     async function product_name_price(page,Mprice,minprice){
  26 |     const prod_name=await page.locator(`//ul[@class="results-base"]//div[@class="product-price"][contains(.,"Rs. ${minprice}")]/ancestor::li[@class="product-base"]//h4[@class="product-product"]`).
  27 |     first().innerText()
  28 |     console.log(prod_name)
  29 |     }
  30 |     const {Mprice,minprice}=await lowestPrice(page)
  31 |     await product_name_price(page,Mprice,minprice)
  32 | })
  33 | 
  34 | async function findHighestRating(page){
  35 |     const allRating=page.locator('//div[contains(@class,"a-row") and contains(@class,"a-size-small")]/span[@class="a-size-small a-color-base"]')
  36 |     const allRatingList=await allRating.allInnerTexts()
  37 |     console.log(allRatingList)
  38 |     // const ratings=allratingList.map(r=>Number(r))
  39 |     // console.log(await ratings)
  40 |     // const maxRating=Math.max(...ratings)
  41 |     // const prodName= await getProdName(page,maxRating)
  42 |     // console.log('Max Rating:',maxRating)
  43 |     // console.log('Product Name:',prodName)
  44 | }
  45 | 
  46 | async function getProdName(page,maxRating) {
  47 |     const productName=page.locator(
  48 |         `//div[@data-cy="reviews-block"]//div[@class="a-row a-size-small"]/span[@class="a-size-small a-color-base"][contains(.,"${maxRating}")]/ancestor::div[@role="listitem"]//div[@data-cy="title-recipe"]/a//h2/span`).allInnerTexts()
  49 |     return productName;
  50 | }
  51 | 
  52 | test.only('find prod name and highest rating', async({page})=>{
  53 |     await page.goto('https://www.amazon.in/')
> 54 |     await page.getByPlaceholder('Search Amazon.in').fill('Iphone 18 Pro')
     |                                                     ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  55 |     await page.locator('#nav-search-submit-button').click()
  56 |     await findHighestRating(page)
  57 | })
```