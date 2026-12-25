import {test, expect} from '@playwright/test';

test('static dropdown', async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-dropdowns');

    /*await page.getByRole('button',{name:"Dropdowns"}).click()

    await page.locator('#sorted-list').selectOption('Elephant')*/

    /*const list=await page.$$('#sorted-list option')

    console.log(list.length)*/

    /*const listcontent=await page.locator('#sorted-list').textContent()
    await expect(listcontent.includes('Lion')).toBeTruthy()*/

    /*const listcontent=await page.$$('#sorted-list option')
    for(const option of listcontent)
    {
        console.log(await option.textContent())
    }*/

    /*const listcontent=await page.$$('#sorted-list option')
    let status=false;
    for(const option of listcontent)
    {
        let value=await option.textContent();
        if(value.includes('Dog'))
        {
            status=true;
            break;
        }
    }
    await expect(status).toBeTruthy()*/

    const listcontent=await page.locator('#sorted-list option');
    const count=await listcontent.count()
    for(let i=0;i<count;i++)
    {
        let option=listcontent.nth(i)
        let value=await option.textContent()
        if(value.includes('Giraffe'))
        {
            await page.selectOption("#sorted-list",'Giraffe');
            break;
        }
    }
    await page.waitForTimeout(2000)
})