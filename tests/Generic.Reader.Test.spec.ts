import {test,expect} from "@playwright/test";
import { LoginPage } from "../Pages";  
import {filetype} from "../utils/Generic_Reader";
import { Logindata } from "../utils/Generic_Reader";

const record: Logindata[] = filetype("csv", "TestData/TestData.csv",0);

for (const data of record) {
  //if(!data.Run) return ;
  test(`Login Test For ${data.username}`, async ({ page }) => {

    const loginObj = new LoginPage(page);

      await loginObj.navigateTo();

    //await loginObj.enterUsername("Roy1");
    //await loginObj.enterPassword("Roy123");

   //test.step("Login Process..", async () => {

      if (data.status === "valid") {
        //await page.waitForTimeout(2000);

        await loginObj.login(data.username, data.password);
        //console.log(await page.locator('#loginusername').inputValue());
        //console.log(await page.locator('#loginpassword').inputValue());
        //await loginObj.clickLoginButton();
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


 // });
}