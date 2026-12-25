# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: xpath.spec.js >> product count 
- Location: tests\xpath.spec.js:7:5

# Error details

```
Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/boy-tshirts
Call log:
  - navigating to "https://www.myntra.com/boy-tshirts", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | //requirement list the product count and lowest value
  4  | //total no of products 50
  5  | //min price from 50 products
  6  | //product name of the min price
  7  | test('product count ', async({page})=>{
  8  | 
> 9  |     await page.goto('https://www.myntra.com/boy-tshirts')
     |                ^ Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/boy-tshirts
  10 | 
  11 |     const product_count=await page.locator('//ul[@class="results-base"]/il')
  12 |     console.log(product_count.count())
  13 | })
```