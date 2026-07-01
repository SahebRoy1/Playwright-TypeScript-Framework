import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';

// Declare the interface for the login data with column headers as properties
interface LoginData {
  email: string;
  password: string;
  status: "valid" | "invalid";
}

// Load the excel workbook synchronously.
const workBook = XLSX.readFile("data.xlsx");

//Target the first sheet in the workbook.

const sheetName = workBook.SheetNames[0];
const workSheet = workBook.Sheets[sheetName];

// Convert the worksheet data to JSON format.
const results: LoginData[] = XLSX.utils.sheet_to_json(workSheet, { defval: "" });
 

for (const {email,password,status} of results) {
    
    test(`Login Test for ${email}`, async ({ page }) => {
        
        await page.goto("https://demowebshop.tricentis.com/login");
        await page.fill("#Email", email);
        await page.fill("#Password", password);
        await page.click("input[value='Log in']");
        
        console.log(status, email, password);
        
        if (status === "valid") {
            await expect(page.locator("a.account").nth(0)).toHaveText(email);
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




