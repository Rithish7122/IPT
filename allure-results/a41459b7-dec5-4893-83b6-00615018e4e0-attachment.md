# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: xpath.spec.js >> find prod name and highest rating
- Location: tests\xpath.spec.js:51:6

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('//div[@data-cy="reviews-block"]/div/span[@class="a-size-small a-color-base"]')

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
  35 |     const allrating=page.locator('//div[@data-cy="reviews-block"]/div/span[@class="a-size-small a-color-base"]')
> 36 |     const allratingList=await allrating.textContent()
     |                                         ^ Error: locator.textContent: Target page, context or browser has been closed
  37 |     console.log(allratingList)
  38 |     const ratings=allratingList.map(r=>Number(r))
  39 |     console.log(ratings)
  40 |     const maxRating=Math.max(...ratings)
  41 |     // const prodName= await getProdName(page,maxRating)
  42 |     // console.log('Max Rating:',maxRating)
  43 |     // console.log('Product Name:',prodName)
  44 | }
  45 | 
  46 | async function getProdName(page,maxRating) {
  47 |     const productName=page.locator(`//div[@data-cy="reviews-block"]//div[@class="a-row a-size-small"]/span[@class="a-size-small a-color-base"][contains(.,"${maxRating}")]/ancestor::div[@role="listitem"]//div[@data-cy="title-recipe"]/a//h2/span`).allInnerTexts()
  48 |     return productName;
  49 | }
  50 | 
  51 | test.only('find prod name and highest rating', async({page})=>{
  52 |     await page.goto('https://www.amazon.in/')
  53 |     await page.getByPlaceholder('Search Amazon.in').fill('Iphone 18 Pro')
  54 |     await page.locator('#nav-search-submit-button').click()
  55 |     await findHighestRating(page)
  56 | })
```