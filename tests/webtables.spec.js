import {test,expect} from '@playwright/test';
import { count } from 'node:console';

//handling webtables without pagination

/*test('Static table', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    // await page.getByTitle('Static Web Table')

    async function scrollToTitle(){
        const title=page.getByText('Static Web Table');

        await title.scrollIntoViewIfNeeded();

        await expect(title).toBeVisible();

        await page.waitForTimeout(2000);
    }

    await scrollToTitle();

    async function BookTable(){

        const table=await page.locator('table[name="BookTable"]')

        //total number of rows and columns
        const columns=await table.locator('tbody tr th')
        console.log('Number of colums:',await columns.count())
        // await expect(columns).toHaveCount(4)

        const rows=await table.locator('tbody tr')
        console.log('Number of rows:', await rows.count())
        // await expect(rows).toHaveCount(7)

        //Read table data using loops
        for(let i=0;i< await rows.count();i++){
            const row=rows.nth(i)
            const data=row.locator('td')
            for(let j=0;j< await data.count();j++){
                const cell=data.nth(j)
                console.log(await data.allTextContents())
            }
            // const bookname=row.locator('td').nth(0)
            // console.log(await bookname.allTextContents())
        }
        

        /*const matchedRow=rows.filter({
            has:page.locator('td'),
            hasText:'Learn JS'
        })
    }

    await BookTable()

})*/

/*test.only('static webtable', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.mouse.wheel(0,1800)

    const table=await page.locator('table[name="BookTable"]')
    //rows
    const rows=await table.locator('tbody tr')
    console.log('Number of rows:',await rows.count())

    //columns
    const columns=await table.locator('tbody tr th')
    console.log('Number of columns:',await columns.count())
    /*for(let i=0;i<await columns.count();i++){
        const data=await columns.nth(i)
        console.log(await data.allTextContents())
    }*/

    /*const jsRow=rows.filter({
        hasText:"Learn JS"
    })
    const alltds=await jsRow.locator('td')
    const Bookname= await alltds.nth(0).textContent()
    const Author= await alltds.nth(1).textContent()
    const Subject= await alltds.nth(2).textContent()
    const Price= await alltds.nth(3).textContent()*/

    // console.log('Bookname:',Bookname,'|','Author:',Author,'|','Subject:',Subject,'|','Price:',Price)

/*    async function webtable(page,rows,name){

        const Rows=rows.filter({
            hasText:name
        })
        const alltds=await Rows.locator('td')
        const TotalPrice=[]
        // const Bookname= await alltds.nth(0).textContent()
        // const Author= await alltds.nth(1).textContent()
        // const Subject= await alltds.nth(2).textContent()
        const Price= Number(await alltds.nth(3).textContent())
        TotalPrice.push(Price)
        // console.log('Bookname:',Bookname,'|','Author:',Author,'|','Subject:',Subject,'|','Price:',Price)
        console.log(TotalPrice)
    }
    await webtable(page,rows,'Learn Selenium')
    await webtable(page,rows,'Learn Java')
    await webtable(page,rows,'Learn JS')
    await webtable(page,rows,'Master In Selenium')
    await webtable(page,rows,'Master In Java')
    await webtable(page,rows,'Master In JS')
    await page.waitForTimeout(2000)
})*/

/*test.skip('Dynamic Web Table',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.mouse.wheel(0,1900)

    //table
    const table=await page.locator('table[id=taskTable]')
    //rows & columns
    const columns=await table.locator('thead tr th')
    const rows=await table.locator('tbody tr')
    console.log('Number of columns:',await columns.count())
    console.log('number of rows:',await rows.count())

    async function Dtable(page,rows,name){
        const Row=await rows.filter({
            hasText: name
        })
        const alltds=await Row.locator('td')
        const Name=await alltds.nth(0).textContent()
        const Disk=await alltds.nth(1).textContent()
        const Network=await alltds.nth(2).textContent()
        const Memory=await alltds.nth(3).textContent()
        const CPU=await alltds.nth(4).textContent()
        console.log('--------------------------------------------------------------')
        console.log('Name:',Name,'|','Disk:',Disk,'|','Network:',Network,'|','Memory:',Memory,'|','CPU:',CPU)
        console.log('--------------------------------------------------------------')
    }
    await Dtable(page,rows,'Chrome')
    await Dtable(page,rows,'Internet Explorer')
    await Dtable(page,rows,'System')
    await Dtable(page,rows,'Firefox')

})*/


/*test.only('table pagination',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.mouse.wheel(0,2000)

    const table=await page.locator('div[class="table-container"]')
    //rows & columns
    const columns=await table.locator('thead tr th')
    console.log('Number of columns:',await columns.count())

    const rows=await table.locator('tbody tr')
    console.log("Number of rows:", await rows.count())

    //pagination using for loop
    const page_next=await page.locator('//ul[@id="pagination"]/li')
    const page_nextcount=await page_next.count()
    for(let p=0;p<await page_nextcount;p++){
        if(p>0){
            await page_next.nth(p).click()
        }
        for(let i=0;i<await rows.count();i++){
        const alltds=rows.nth(i).locator('td')
        for(let j=0;j<await columns.count()-1;j++){
            const tdtext=await alltds.nth(j).textContent()
            console.log(tdtext)
        }
    }
    }
/*    for(let i=0;i<await rows.count();i++){
        const alltds=rows.nth(i).locator('td')
        for(let j=0;j<await columns.count()-1;j++){
            const tdtext=await alltds.nth(j).textContent()
            console.log(tdtext)
        }
    }
})*/

test('ipltable',async({page})=>{
    
    await page.goto('https://www.iplt20.com/points-table')

    const table=await page.getByTestId('ipl-points-table-wide')

    //columns &rows
    const col=await table.locator('thead tr th')
    console.log(await col.count())

    const row=await table.locator('tbody tr')
    console.log(await row.count())

    const rows=await row.filter({
        hasText:'Chennai Super Kings'
    })
    const alltds= await rows.locator('td')
    const points=await alltds.nth(1).textContent()
    const wins=await alltds.nth(2).textContent()
    const lose=await alltds.nth(3).textContent()
    console.log(await points, await wins,await lose)
})