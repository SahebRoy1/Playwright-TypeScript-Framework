import fs from 'fs';
import { test, expect } from '@playwright/test';
import { readcsv } from "../utils/CSV_Reader";
import { LoginPage } from '../Pages';


const record = readcsv('TestData/TestData.csv');

for (const data of record) {
  //if(!data.Run) return ;
  test(`CSV Login Test For ${data.username}`, async ({ page }) => {

    const loginObj = new LoginPage(page);

    test.step("Open the Login Page", async () => {
      await loginObj.navigateTo();
    });

    //await loginObj.enterUsername("Roy1");
    //await loginObj.enterPassword("Roy123");
   test.step("Login Process..", async () => {

      if (data.status === "valid") {
        await page.waitForTimeout(2000);

        await loginObj.login(data.username, data.password);
        //console.log(await page.locator('#loginusername').inputValue());
        //console.log(await page.locator('#loginpassword').inputValue());
        await loginObj.clickLoginButton();
        await loginObj.clicklogoutButton();
      }
      else {
        await page.waitForTimeout(2000);
        await loginObj.clickLoginLink();
        await page.on("dialog", async (dialog) => {
          console.log(`Dialog type: ${dialog.type()}`);
          await dialog.accept();
        })

        await loginObj.enterUsername(data.username);
        console.log(await page.locator('#loginusername').inputValue());
        await loginObj.enterPassword(data.password);
        console.log(await page.locator('#loginpassword').inputValue());
        await loginObj.clickLoginButton();
      }

   });


  });
}