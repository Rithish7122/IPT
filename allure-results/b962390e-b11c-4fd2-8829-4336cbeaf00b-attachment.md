# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: webtables.spec.js >> Dynamic Web Table
- Location: tests\webtables.spec.js:108:6

# Error details

```
Error: locator.count: Test ended.
```

# Test source

```ts
  17  |         await page.waitForTimeout(2000);
  18  |     }
  19  | 
  20  |     await scrollToTitle();
  21  | 
  22  |     async function BookTable(){
  23  | 
  24  |         const table=await page.locator('table[name="BookTable"]')
  25  | 
  26  |         //total number of rows and columns
  27  |         const columns=await table.locator('tbody tr th')
  28  |         console.log('Number of colums:',await columns.count())
  29  |         // await expect(columns).toHaveCount(4)
  30  | 
  31  |         const rows=await table.locator('tbody tr')
  32  |         console.log('Number of rows:', await rows.count())
  33  |         // await expect(rows).toHaveCount(7)
  34  | 
  35  |         //Read table data using loops
  36  |         for(let i=0;i< await rows.count();i++){
  37  |             const row=rows.nth(i)
  38  |             const data=row.locator('td')
  39  |             for(let j=0;j< await data.count();j++){
  40  |                 const cell=data.nth(j)
  41  |                 console.log(await data.allTextContents())
  42  |             }
  43  |             // const bookname=row.locator('td').nth(0)
  44  |             // console.log(await bookname.allTextContents())
  45  |         }
  46  |         
  47  | 
  48  |         /*const matchedRow=rows.filter({
  49  |             has:page.locator('td'),
  50  |             hasText:'Learn JS'
  51  |         })*/
  52  |     }
  53  | 
  54  |     await BookTable()
  55  | 
  56  | })
  57  | 
  58  | test.skip('static webtable', async({page})=>{
  59  | 
  60  |     await page.goto('https://testautomationpractice.blogspot.com/')
  61  |     await page.mouse.wheel(0,1800)
  62  | 
  63  |     const table=await page.locator('table[name="BookTable"]')
  64  |     //rows
  65  |     const rows=await table.locator('tbody tr')
  66  |     console.log('Number of rows:',await rows.count())
  67  | 
  68  |     //columns
  69  |     const columns=await table.locator('tbody tr th')
  70  |     console.log('Number of columns:',await columns.count())
  71  |     /*for(let i=0;i<await columns.count();i++){
  72  |         const data=await columns.nth(i)
  73  |         console.log(await data.allTextContents())
  74  |     }*/
  75  | 
  76  |     /*const jsRow=rows.filter({
  77  |         hasText:"Learn JS"
  78  |     })
  79  |     const alltds=await jsRow.locator('td')
  80  |     const Bookname= await alltds.nth(0).textContent()
  81  |     const Author= await alltds.nth(1).textContent()
  82  |     const Subject= await alltds.nth(2).textContent()
  83  |     const Price= await alltds.nth(3).textContent()*/
  84  | 
  85  |     // console.log('Bookname:',Bookname,'|','Author:',Author,'|','Subject:',Subject,'|','Price:',Price)
  86  | 
  87  |     async function webtable(page,rows,name){
  88  | 
  89  |         const Rows=rows.filter({
  90  |             hasText:name
  91  |         })
  92  |         const alltds=await Rows.locator('td')
  93  |         const Bookname= await alltds.nth(0).textContent()
  94  |         const Author= await alltds.nth(1).textContent()
  95  |         const Subject= await alltds.nth(2).textContent()
  96  |         const Price= await alltds.nth(3).textContent()
  97  |         console.log('Bookname:',Bookname,'|','Author:',Author,'|','Subject:',Subject,'|','Price:',Price)
  98  |     }
  99  |     await webtable(page,rows,'Learn Selenium')
  100 |     await webtable(page,rows,'Learn Java')
  101 |     await webtable(page,rows,'Learn JS')
  102 |     await webtable(page,rows,'Master In Selenium')
  103 |     await webtable(page,rows,'Master In Java')
  104 |     await webtable(page,rows,'Master In JS')
  105 |     await page.waitForTimeout(2000)
  106 | })
  107 | 
  108 | test.only('Dynamic Web Table',async({page})=>{
  109 | 
  110 |     await page.goto('https://testautomationpractice.blogspot.com/')
  111 |     await page.mouse.wheel(0,1900)
  112 | 
  113 |     //table
  114 |     const table=await page.locator('table[id=taskTable]')
  115 |     //rows
  116 |     const rows=await table.locator('tbody tr')
> 117 |     console.log('number of rows:',rows.count())
      |                                        ^ Error: locator.count: Test ended.
  118 | 
  119 | 
  120 | })
  121 | 
  122 | 
  123 | 
```