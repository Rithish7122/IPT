import {test, expect} from '@playwright/test';

test.beforeEach(async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs');
});

test('inputform',async({page})=>{
    await page.getByLabel('Name').first().fill('Rithish');
    await page.getByLabel('Email').first().fill('Rithishravi26@gmail.com');
    await page.getByLabel('Address').first().fill('chennai, navalur');

    await expect(page.getByLabel('Name').first()).toHaveValue('Rithish');
    await expect(page.getByLabel('Email').first()).toHaveValue('Rithishravi26@gmail.com');
    await expect(page.getByLabel('Address').first()).toHaveValue('chennai, navalur');  
});

test('radio', async({page})=>{

    const female=page.getByRole('radio',{name:'Female'});
    const male=page.getByRole('radio',{name:'Male',exact:true});

    await male.check()
    await expect(male).toBeChecked()

    await female.check()
    await expect(female).toBeChecked()
    await expect(male).not.toBeChecked()
    
    await expect(page.locator('input[name="gender"]')).toHaveCount(3);
});

test('toggle', async({page})=>{

    //await page.mouse.wheel(0,500)
    await page.getByTestId('pp-side-nav-checkboxes').click()
    const notification=page.getByRole('checkbox',{name:'Enable Notifications'});
    const alert=page.getByRole('checkbox',{name:'Email Alerts'});
    const autosave=page.getByRole('checkbox',{name:'Auto Save'});

    await expect(notification).not.toBeChecked()
    await expect(alert).toBeChecked()
    await expect(autosave).not.toBeChecked()

    await notification.check()
    await alert.uncheck()
    await autosave.setChecked(true)

    await expect(notification).toBeChecked()
    await expect(alert).not.toBeChecked()
    await expect(autosave).toBeChecked()

    await expect(page.getByRole('switch')).toHaveCount(0);
    await page.waitForTimeout(2000)
});

test('checkbox task4',async({page})=>{

    await page.getByTestId('pp-side-nav-checkboxes').click()

    const alldays= page.getByRole('checkbox',{name:'Select all days'})

    await expect(alldays).not.toBeChecked()

    await alldays.check()

    await expect(page.locator('input[name=days]')).toHaveCount(7)
    await page.waitForTimeout(2000)
})

test('checkbox test8', async({page})=>{

    await page.getByTestId('pp-side-nav-checkboxes').click()

    const alldays= page.getByRole('checkbox',{name:'Select all days'})
    const days=page.locator('input[name=days]')

    await expect(alldays).not.toBeChecked()

    await alldays.check()
    await expect(days).toHaveCount(7)
    for(const day of await days.all()) await expect(day).toBeChecked()
        await page.getByRole('checkbox',{name:'wednesday'}).uncheck()
        await expect(page.getByRole('checkbox',{name:'wednesday'})).not.toBeChecked()
        await expect(page.getByRole('checkbox',{name:'sunday'})).toBeChecked()
        await expect(alldays).not.toBeChecked()
    
    const partial=await alldays.evaluate((el)=>el.indeterminate);
    await expect(partial).toBe(true);
})

test('tooltip', async({page})=>{

    await page.getByTestId('pp-side-nav-tooltip').click()
    const deliverytime=await page.locator('#tooltip-trigger')

    await deliverytime.hover()

    const time=await page.locator('#tooltip-bubble')
    await expect(time).toBeVisible()
    await expect(time).toHaveText("Standard delivery takes 3–5 working days.")

    await page.waitForTimeout(2000)

    await page.mouse.move(100,300)

    const status=page.locator('#tooltip-state')
    //await expect(status).toBeHidden()
    await expect(status).toHaveText('hidden')

    await page.waitForTimeout(2000)
})

test.only('multi-select',async({page})=>{

    await page.getByTestId('pp-side-nav-multiselects').click()

    const brands=await page.locator('#colors')
    await brands.selectOption(["puma","puma-alt"])

    await expect(brands).toHaveValues(["puma","puma-alt"])

    await expect(page.getByRole('option',{name:"Puma"})).toHaveCount(2)

    await page.waitForTimeout(2000)
})

