import {test, expect} from '@playwright/test';
import testData from '../LoginData1.json';
test.describe('JSON DDT Test',()=>{
    for(const {email, password, Valid} of testData){
        test(`Login Test for ${email}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");
            await page.fill("#Email", email);
            await page.fill("#Password", password);
            await page.click("input[value='Log in']");
            if(Valid){
                await expect(page.locator("a.account").nth(0)).toHaveText(email);
                await expect(page.locator("a.ico-logout")).toBeVisible();
            }
            else{
                await expect(page.locator("div.validation-summary-errors")).toBeVisible(); 
                await expect.poll(async() => {
                    return page.locator("div.validation-summary-errors").innerText();
                }).toMatch(/^Login was unsuccessful. Please correct the errors and try again\./);
                console.log(await page.locator("div.validation-summary-errors").innerText());
                await expect(page.url()).toBe("https://demowebshop.tricentis.com/login");
            }
        });
    }
});