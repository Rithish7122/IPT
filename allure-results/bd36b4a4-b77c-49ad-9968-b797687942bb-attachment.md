# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: xpath.spec.js >> find prod name and highest rating
- Location: tests\xpath.spec.js:53:6

# Error details

```
Error: page.waitForSelector: Target page, context or browser has been closed
Call log:
  - waiting for locator('//div[contains(@class,"a-row") and contains(@class,"a-size-small")]/span[@class="a-size-small a-color-base"]') to be visible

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
> 35 |     await page.waitForSelector('//div[contains(@class,"a-row") and contains(@class,"a-size-small")]/span[@class="a-size-small a-color-base"]')
     |                ^ Error: page.waitForSelector: Target page, context or browser has been closed
  36 |     const allRating=page.locator('//div[contains(@class,"a-row") and contains(@class,"a-size-small")]/span[@class="a-size-small a-color-base"]')
  37 |     const allRatingList=await allRating.allInnerTexts()
  38 |     console.log(allRatingList)
  39 |     // const ratings=allratingList.map(r=>Number(r))
  40 |     // console.log(await ratings)
  41 |     // const maxRating=Math.max(...ratings)
  42 |     // const prodName= await getProdName(page,maxRating)
  43 |     // console.log('Max Rating:',maxRating)
  44 |     // console.log('Product Name:',prodName)
  45 | }
  46 | 
  47 | async function getProdName(page,maxRating) {
  48 |     const productName=page.locator(
  49 |         `//div[@data-cy="reviews-block"]//div[@class="a-row a-size-small"]/span[@class="a-size-small a-color-base"][contains(.,"${maxRating}")]/ancestor::div[@role="listitem"]//div[@data-cy="title-recipe"]/a//h2/span`).allInnerTexts()
  50 |     return productName;
  51 | }
  52 | 
  53 | test.only('find prod name and highest rating', async({page})=>{
  54 |     await page.goto('https://www.amazon.in/')
  55 |     await page.getByPlaceholder('Search Amazon.in').fill('Iphone 18 Pro')
  56 |     await page.locator('#nav-search-submit-button').click()
  57 |     await findHighestRating(page)
  58 | })
```