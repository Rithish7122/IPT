import {test} from '@playwright/test';
test('keyboardactions', async ({page})=>{
    await page.goto('https://www.amazon.in/ref=nav_logo')
    const searchbox=await page.locator('#twotabsearchtextbox').first();
    await searchbox.fill('playstation 5');
    await page.waitForTimeout(2000);
    // await page.keyboard.press('Escape');
    await page.waitForTimeout(2000);
    await searchbox.press('ArrowDown');
    await page.waitForTimeout(2000);
    await searchbox.press('ArrowDown');
    await page.waitForTimeout(2000);
    await searchbox.press('ArrowUp');
    await searchbox.press('ArrowUp');
    await searchbox.press('Control+A');
    await searchbox.press('Delete');
    await page.waitForTimeout(2000);
})