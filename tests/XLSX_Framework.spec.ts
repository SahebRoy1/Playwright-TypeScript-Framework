import {test,expect} from "@playwright/test";
import {readxlsx} from "../utils/xlsx_Reader";
import { LoginPage } from "../Pages";

const exceldata = readxlsx("TestData.xlsx",0);

for(const data of exceldata)
{

test(`ExcelFrameowrk Login Test For ${data.username}`, async({page}) => {

   const loginObj = new LoginPage(page);

   await loginObj.navigateTo();
   if(data.status === "valid"){
   //await loginObj.enterUsername("Roy1");
   //await loginObj.enterPassword("Roy123");
  await loginObj.login(data.username, data.password);
  console.log(await page.locator('#loginusername').inputValue());
  console.log(await page.locator('#loginpassword').inputValue());
  await loginObj.clickLoginButton();
  await loginObj.clicklogoutButton();
   }
   else{
  await loginObj.clickLoginLink();
  await page.on("dialog" ,async(dialog) => {
   console.log(`Dialog type: ${dialog.type()}`); 
    await dialog.accept();   })

await loginObj.enterUsername(data.username);
console.log(await page.locator('#loginusername').inputValue());
await loginObj.enterPassword(data.password);
console.log(await page.locator('#loginpassword').inputValue());
await loginObj.clickLoginButton();
  }

});
}