import {test, expect} from '@playwright/test';

test('Screenshot example', async ({page}) => {
    await page.goto('https://bstackdemo.com/');
   const timeStamp = Date.now(); //
   const readableDate= new Date(timeStamp).toLocaleString().replace(/[:\/]/g, '-'); // Replace characters that are not allowed in file names

   await page.screenshot({path:  `Screenshots/PageScreenshots/${readableDate}.png`, fullPage: true});

   const searchLocator = page.locator("button:has-text('Search')");
   await searchLocator.screenshot({path: `Screenshots/SearchButton/${readableDate}.png`});

   const signInLocator = page.locator("#signin");
   await signInLocator.click();

   const userName =page.locator(".css-1hwfws3").nth(0);// Select the first input field for username
   await userName.click();
   await page.locator("#react-select-2-option-0-0").click();// Select the first option from the dropdown for username

   const password = page.locator(".css-1hwfws3").nth(1);// Select the second input field for password
   await password.click();
    await page.locator("#react-select-3-option-0-0").click(); // Select the first option from the dropdown for password
   // Poll until the inner text of the second element with class "css-1uccc91-singleValue" matches the expected password, indicating that the password has been entered correctly
   await expect.poll( async () =>
     {
        return await page.locator(".css-1uccc91-singleValue").nth(1).textContent() ; // Retrieve the inner text of the second element with class "css-1uccc91-singleValue"
     },
     {
        message: "Password should be entered correctly",
        timeout: 5000   
     }).toBe("testingisfun99"); // Ensure the password has been entered correctly

    await page.screenshot({
      path: `Screenshots/SignInPage/${readableDate}.png`,
       fullPage: true,
      mask: [page.locator(".css-1uccc91-singleValue").nth(1)] // Mask the password field in the screenshot to protect sensitive information
   });
    //await page.close();
   const videoPath = await page.video()?.path(); // Get the path of the recorded video for the test
   console.log(`Video recorded at: ${videoPath}`); // Log the path of the recorded video to the console

   await page.video()?.saveAs("./Videos/Login.webm"); // Save the recorded video to a specific location with a custom name

   await page.video()?.delete(); // Delete the recorded video after saving it to free up storage space
   
  
});