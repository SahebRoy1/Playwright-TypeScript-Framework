import {test, expect} from "@playwright/test";
test("Bootstrap complex Date Picker", async ({page}) => {

    await page.goto("https://www.booking.com/");
    //await page.waitForTimeout(2000);

const dialogBoxCancelButton = page.locator("button[aria-label='Dismiss sign-in info.']"); // Locate the cancel button in the dialog box
await dialogBoxCancelButton.click(); // Click on the cancel button to dismiss the dialog box    

const checkInOutDateButton = page.getByTestId('searchbox-dates-container'); // Locate the check-in check-out calendar date button
await checkInOutDateButton.click(); // Click on the check-in check-out calendar date button to open the date picker widget

const checkinMonth = "June";
const checkinYear = "2026";
const checkinDate = "28";

while (true)
{
    const checkinDateHeading = await page.locator("div.d7bd90e008 h3.e7addce19e").nth(0).innerText();
    const monthText = checkinDateHeading.split(" ")[0]; // Extract the month text from the heading
const yearText = checkinDateHeading.split(" ")[1]; // Extract the year text from the heading
if (monthText.trim() === checkinMonth && yearText.trim() === checkinYear)
{ 
console.log(`Current checkin Month: ${monthText}`); 
console.log(`Current checkin Year: ${yearText}`);
// If the desired month and year are found, exit the loop    
    break;
}
else {
    const nextButton = page.locator("button[aria-label$='Next month']"); // Locate the next button in the date picker widget
    await nextButton.click(); // Click the next button to navigate to the next month
}
}
const checkinDateLocator = page.locator(`.b8fcb0c66a tbody td span[role='checkbox']:has-text('${checkinDate}')`).nth(0); // Locate the desired date in the date picker widget using a text selector
await checkinDateLocator.click(); // Click on the desired date to select it in the date picker widget
await page.waitForTimeout(2000); // Wait for 2 seconds to observe the selected date in the date picker widget

/******************************************************************************************************************************************************** */
const checkOutMonth = "July";
const checkOutYear = "2026";
const checkOutDate = "20";

while (true)
{
    const checkOutDateHeading = await page.locator("div.d7bd90e008 h3.e7addce19e").nth(1).innerText(); // Extract the year text from the heading
    const monthText = checkOutDateHeading.split(" ")[0]; // Extract the month text from the heading
const yearText = checkOutDateHeading.split(" ")[1]; // Extract the year text from the heading
if (monthText.trim() === checkOutMonth && yearText.trim() === checkOutYear)
{ 
console.log(`Current checkOut Month: ${monthText}`); 
console.log(`Current checkOut Year: ${yearText}`);
// If the desired month and year are found, exit the loop    
    break;
}
else {
    const nextButton = page.locator("button[aria-label$='Next month']"); // Locate the next button in the date picker widget
    await nextButton.click(); // Click the next button to navigate to the next month
}
}
const checkOutDateLocator = page.locator(`.b8fcb0c66a tbody td span[role='checkbox']:has-text('${checkOutDate}')`).nth(1); // Locate the desired date in the date picker widget using a text selector
await checkOutDateLocator.click(); // Click on the desired date to select it in the date picker widget
await page.waitForTimeout(2000); // Wait for 2 seconds to observe the selected date in the date picker widget


});