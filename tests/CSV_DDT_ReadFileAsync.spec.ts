import fs from 'fs';
import { test, expect } from '@playwright/test';
import { parse } from 'csv-parse/sync'; // Switch to standard synchronous parsing
//import { parse } from 'csv-parse/dist/cjs/sync.cjs';

// 1. Define your interface for safety
// Define the structure of your CSV data. Creates a TypeScript interface named LoginData to define the blueprint of our CSV columns.Interview Point: Mention that avoid using any. Using an explicit interface ensures type safety, prevents spelling errors during coding, and provides auto-completion inside your IDE.
interface LoginData { 
    email: string;
    password: string;   
    status: 'valid' | 'invalid';
}

// 2. Read and parse your CSV file synchronously upfront
const fileContent = fs.readFileSync("Data.csv", 'utf-8');
const results: LoginData[] = parse(fileContent, {
    columns: true, // Automatically map CSV headers to object keys
    skip_empty_lines: true, // Skip any empty lines in the CSV
    trim: true // Trim whitespace from values
});

// 3. Loop dynamically to create distinct tests for each user row
for (const data of results) {
    
    test(`Login Test for ${data.email}`, async ({ page }) => {
        
        await page.goto("https://demowebshop.tricentis.com/login");
        await page.fill("#Email", data.email);
        await page.fill("#Password", data.password);
        await page.click("input[value='Log in']");
        
        console.log(data.status, data.email, data.password);
        
        if (data.status === "valid") {
            await expect(page.locator("a.account").nth(0)).toHaveText(data.email);
            await expect(page.locator("a.ico-logout")).toBeVisible();
        } else {
            const errorLocator = page.locator("div.validation-summary-errors");
            
            await expect(errorLocator).toBeVisible(); 
            await expect(errorLocator).toContainText(
                "Login was unsuccessful. Please correct the errors and try again."
            );
            
            await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
        }
    });
}