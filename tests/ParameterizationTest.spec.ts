import {test,expect} from '@playwright/test';

test.describe('Parameterization Test @parameterization',()=>{
    // Approach 1: Using for...of loop
    /*const testData=[ // This is an array of objects where each object represents a test case with email, password, and validity status.
        {email: 'roytester@gmail.com', password: 'Roy1234', Valid: true},// 
        {email: 'Jane@example.com', password: 'password2', Valid: false},
        {email: 'Baibhav@gmail.com', password: 'Baibhav1234', Valid: false}
    ]; */

    const testData=[ // This is an array of objects where each object represents a test case with email, password, and validity status.
        [ 'roytester@gmail.com','Roy1234', 'validTest'],// 
        ['Jane@example.com','password2', 'InvalidTest'],
        ['Baibhav@gmail.com', 'Baibhav1234', 'InvalidTest']
    ];
    for(const [email, password, Valid] of testData){
        test(`Login Test for ${email}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");
            await page.fill("#Email", email);
            await page.fill("#Password", password);
            await page.click("input[value='Log in']"); 
            if(Valid=='validTest'){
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
    // Approach 2: Using forEach loop

    testData.forEach(([email, password, Valid])=>{
        test(`Login Test with ${email}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");
            await page.fill("#Email", email);
            await page.fill("#Password", password);
            await page.click("input[value='Log in']");
            if(Valid=='validTest'){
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
    });
});