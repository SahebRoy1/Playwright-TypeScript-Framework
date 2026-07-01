import {test, expect} from "@playwright/test";
import { LoginPage } from "../Pages";
import testData from "../LoginCredential.json";

test("POM Login Class Test", async({page}) => {

   const loginObj = new LoginPage(page);

   await loginObj.navigateTo();

   //await loginObj.enterUsername("Roy1");
   //await loginObj.enterPassword("Roy123");
  await loginObj.login(testData.Valid_User.UserName, testData.Valid_User.Password);
  await loginObj.clicklogoutButton();

  await loginObj.clickLoginLink();

  // 
  await page.on("dialog" ,async(dialog) => {
   console.log(`Dialog type: ${dialog.type()}`); 
    await dialog.accept();   })

await loginObj.enterUsername(testData.Invalid_user.UserName1);
console.log(await page.locator('#loginusername').inputValue());
expect(await page.locator('#loginusername').inputValue()).toContain("h ");
await loginObj.enterPassword(testData.Invalid_user.Password1);
console.log(await page.locator('#loginpassword').inputValue());
await loginObj.clickLoginButton();
await loginObj.enterUsername(testData.Invalid_user.UserName2);
console.log(await page.locator('#loginusername').inputValue());
expect(await page.locator('#loginusername').inputValue()).toContain("Sjfk");
await loginObj.enterPassword(testData.Invalid_user.Password2);
console.log(await page.locator('#loginpassword').inputValue());
await loginObj.clickLoginButton();
});