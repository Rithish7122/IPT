/*import { test, expect } from '@playwright/test'
import { Agent } from 'node:http'

test('product count ', async ({ page }) => {

    await page.goto('https://www.myntra.com/boy-tshirts')

    //total no of products 50
    const product_count = await page.locator('//ul[@class="results-base"]/li[@class="product-base"]')
    console.log('No of products:', await product_count.count())

    //min price from 50 products
    async function lowestPrice(page) {
        const nondiscountprice = await page.locator('//ul[@class="results-base"]/li[@class="product-base"]//div[@class="product-price"]/span[@class="product-discountedPrice" or not(@class)]')
        const M = nondiscountprice.allInnerTexts()
        const Mprice = (await M).map(q => {
            return Number(q.match(/Rs\.\s*(\d+)/)[1])
        })
        console.log("All price:", await Mprice)
        const minprice = Math.min(...Mprice)
        console.log("Lowest price:", minprice)
        return { Mprice, minprice };
    }
    //product name of the min price
    async function product_name_price(page, Mprice, minprice) {
        const prod_name = await page.locator(`//ul[@class="results-base"]//div[@class="product-price"][contains(.,"Rs. ${minprice}")]/ancestor::li[@class="product-base"]//h4[@class="product-product"]`).
            first().innerText()
        console.log(prod_name)
    }
    const { Mprice, minprice } = await lowestPrice(page)
    await product_name_price(page, Mprice, minprice)
})

async function findHighestRating(page) {
    const allrating = page.locator('//div[@data-component-type="s-search-result"]//div[@class="a-section"]//div[@class="a-section a-spacing-none a-spacing-top-micro"]//span[@class="a-size-small a-color-base"]')
    const allratingList = await allrating.allInnerTexts()
    const ratings = allratingList.map(r => Number(r))
    const maxRating = Math.max(...ratings)
    const prodName = await getProdName(page, maxRating)
    console.log('Max Rating:', maxRating)
    console.log('Product Name:', prodName)
}

async function getProdName(page, maxRating) {
    const productName = page.locator(
        `//div[@data-cy="reviews-block"]//div[@class="a-row a-size-small"]/span[@class="a-size-small a-color-base"][contains(.,"${maxRating}")]/ancestor::div[@role="listitem"]//div[@data-cy="title-recipe"]/a//h2/span`).allInnerTexts()
    return productName;
}*/

/*test.only('find prod name and highest rating', async ({ page }) => {
    await page.goto('https://www.amazon.in/')
    await page.getByPlaceholder('Search Amazon.in').fill('Iphone 18 Pro')
    await page.locator('#nav-search-submit-button').click()
    await page.waitForTimeout(2000)
    await findHighestRating(page)
})*/