import {test,expect} from '@playwright/test'
import {askAI} from './ai_helper'

test('TEST1',async({page})=>{
    await page.goto('https://danube-web.shop/')
})