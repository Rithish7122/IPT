# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: webtables.spec.js >> table pagination
- Location: tests\webtables.spec.js:147:6

# Error details

```
Error: locator.count: Test ended.
```

# Test source

```ts
  56  | 
  57  | })
  58  | 
  59  | /*test.only('static webtable', async({page})=>{
  60  | 
  61  |     await page.goto('https://testautomationpractice.blogspot.com/')
  62  |     await page.mouse.wheel(0,1800)
  63  | 
  64  |     const table=await page.locator('table[name="BookTable"]')
  65  |     //rows
  66  |     const rows=await table.locator('tbody tr')
  67  |     console.log('Number of rows:',await rows.count())
  68  | 
  69  |     //columns
  70  |     const columns=await table.locator('tbody tr th')
  71  |     console.log('Number of columns:',await columns.count())
  72  |     /*for(let i=0;i<await columns.count();i++){
  73  |         const data=await columns.nth(i)
  74  |         console.log(await data.allTextContents())
  75  |     }*/
  76  | 
  77  |     /*const jsRow=rows.filter({
  78  |         hasText:"Learn JS"
  79  |     })
  80  |     const alltds=await jsRow.locator('td')
  81  |     const Bookname= await alltds.nth(0).textContent()
  82  |     const Author= await alltds.nth(1).textContent()
  83  |     const Subject= await alltds.nth(2).textContent()
  84  |     const Price= await alltds.nth(3).textContent()*/
  85  | 
  86  |     // console.log('Bookname:',Bookname,'|','Author:',Author,'|','Subject:',Subject,'|','Price:',Price)
  87  | 
  88  | /*    async function webtable(page,rows,name){
  89  | 
  90  |         const Rows=rows.filter({
  91  |             hasText:name
  92  |         })
  93  |         const alltds=await Rows.locator('td')
  94  |         const TotalPrice=[]
  95  |         // const Bookname= await alltds.nth(0).textContent()
  96  |         // const Author= await alltds.nth(1).textContent()
  97  |         // const Subject= await alltds.nth(2).textContent()
  98  |         const Price= Number(await alltds.nth(3).textContent())
  99  |         TotalPrice.push(Price)
  100 |         // console.log('Bookname:',Bookname,'|','Author:',Author,'|','Subject:',Subject,'|','Price:',Price)
  101 |         console.log(TotalPrice)
  102 |     }
  103 |     await webtable(page,rows,'Learn Selenium')
  104 |     await webtable(page,rows,'Learn Java')
  105 |     await webtable(page,rows,'Learn JS')
  106 |     await webtable(page,rows,'Master In Selenium')
  107 |     await webtable(page,rows,'Master In Java')
  108 |     await webtable(page,rows,'Master In JS')
  109 |     await page.waitForTimeout(2000)
  110 | })*/
  111 | 
  112 | /*test.skip('Dynamic Web Table',async({page})=>{
  113 | 
  114 |     await page.goto('https://testautomationpractice.blogspot.com/')
  115 |     await page.mouse.wheel(0,1900)
  116 | 
  117 |     //table
  118 |     const table=await page.locator('table[id=taskTable]')
  119 |     //rows & columns
  120 |     const columns=await table.locator('thead tr th')
  121 |     const rows=await table.locator('tbody tr')
  122 |     console.log('Number of columns:',await columns.count())
  123 |     console.log('number of rows:',await rows.count())
  124 | 
  125 |     async function Dtable(page,rows,name){
  126 |         const Row=await rows.filter({
  127 |             hasText: name
  128 |         })
  129 |         const alltds=await Row.locator('td')
  130 |         const Name=await alltds.nth(0).textContent()
  131 |         const Disk=await alltds.nth(1).textContent()
  132 |         const Network=await alltds.nth(2).textContent()
  133 |         const Memory=await alltds.nth(3).textContent()
  134 |         const CPU=await alltds.nth(4).textContent()
  135 |         console.log('--------------------------------------------------------------')
  136 |         console.log('Name:',Name,'|','Disk:',Disk,'|','Network:',Network,'|','Memory:',Memory,'|','CPU:',CPU)
  137 |         console.log('--------------------------------------------------------------')
  138 |     }
  139 |     await Dtable(page,rows,'Chrome')
  140 |     await Dtable(page,rows,'Internet Explorer')
  141 |     await Dtable(page,rows,'System')
  142 |     await Dtable(page,rows,'Firefox')
  143 | 
  144 | })*/
  145 | 
  146 | 
  147 | test.only('table pagination',async({page})=>{
  148 | 
  149 |     await page.goto('https://testautomationpractice.blogspot.com/')
  150 | 
  151 |     await page.mouse.wheel(0,2000)
  152 | 
  153 |     const table=await page.locator('div[class="table-container"]')
  154 |     //rows & columns
  155 |     const columns=await table.locator('thead tr th')
> 156 |     console.log('Number of columns:', columns.count())
      |                                               ^ Error: locator.count: Test ended.
  157 | })
```