import{test,expect} from "@playwright/test";
import { LoginPage } from "../Pages";
import testData from "../TestData/LoginCredentials_Array.json";

testData.forEach((data) =>
{
    if(!data.Run) return ;
test(`POM Login Test For ${data.UserName}`, async({page}) => {

   const loginObj = new LoginPage(page);

   await loginObj.navigateTo();
   if(data.Expected === "Success"){
   //await loginObj.enterUsername("Roy1");
   //await loginObj.enterPassword("Roy123");
  await loginObj.login(data.UserName, data.Password);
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

await loginObj.enterUsername(data.UserName);
console.log(await page.locator('#loginusername').inputValue());
await loginObj.enterPassword(data.Password);
console.log(await page.locator('#loginpassword').inputValue());
await loginObj.clickLoginButton();
  }

});
});