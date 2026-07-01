    import fs from 'fs';
    import csv from 'csv-parser';
    import {test,expect} from '@playwright/test';

    function readCSV(): Promise<any[]> {  // Function to read CSV file and return a promise with the results
    return new Promise((Readresolve) => { // Create a new promise that will resolve with the CSV data
        const results: any[] = [];
        fs.createReadStream("Data.csv")
        
        .pipe(csv())
        .on("data", (row) => {
            //console.log("Row read:", row);
            results.push(row);
        })
        .on("end", () => {
            // Process the CSV data
            Readresolve(results);
        });
    });
    }
        
        test("Login Test for", async ({ page }) => {
            const results = await readCSV();
            for (const data of results) {
                await page.goto("https://demowebshop.tricentis.com/login");
                await page.fill("#Email", data.email);
                await page.fill("#Password", data.password);
                await page.click("input[value='Log in']");
                console.log(data.status, data.email, data.password);
                if(data.status === "valid"){
                    await expect(page.locator("a.account").nth(0)).toHaveText(data.email);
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
                
            }
        });

