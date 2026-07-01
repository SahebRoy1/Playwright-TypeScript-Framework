import {Page,test, expect} from "@playwright/test";

async function selectDateFromDatePicker(page:Page, desiredDate:string, desiredMonth:string, desiredYear:string ,isFutureDate:boolean)   {
    let currentMonth: string | null =null; // Initialize a variable to store the current month displayed in the date picker widget
    let currentYear: string | null =null; // Initialize a variable to store the current year displayed in the date picker widget
 // Loop until the desired month and year are found in the date picker widget
while (true) {
const currentMonthLocator = await page.locator(".ui-datepicker-month option").all(); // Get the text content of the current month displayed in the date picker widget
const currentYearLocator = await page.locator(".ui-datepicker-year option").all(); // Get the text content of the current year displayed in the date picker widget
for (const month of currentMonthLocator) {
    const selectedMonth = await month.getAttribute("selected"); // Check if the month option is selected
    if (selectedMonth === "selected") { // If the month option is selected, get its text content
        currentMonth = await month.textContent(); // Get the text content of the selected month option
        break; // Exit the loop once the current month is found
    }

}
for (const year of currentYearLocator) {
    const selectedYear = await year.getAttribute("selected"); // Check if the year option is selected
    if (selectedYear === "selected") { // If the year option is selected, get its text content
        currentYear = await year.textContent(); // Get the text content of the selected year option
        break; // Exit the loop once the current year is found
    }
}

console.log(`Current Month: ${currentMonth}`);
console.log(`Current Year: ${currentYear}`);

// Check if the current month and year match the desired month and year
if (currentMonth?.trim() === desiredMonth.slice(0,3) && currentYear?.trim() === desiredYear) 
{ 
// If the desired month and year are found, exit the loop    
    break;    }

 //future date. If the desired month and year are not found, click on the next button to navigate to the next month in the date picker widget
else if (isFutureDate) 
{ 
  const monthSelection = await page.locator(`Select option:has-text('${desiredMonth.slice(0,3)}')`).innerText(); // Get the text of the month option that matches the desired month (using the first three letters of the month name)
 
  const yearSelection = await page.locator(`Select option:has-text('${desiredYear}')`).innerText(); // Get the text of the year option that matches the desired year
  
  await page.locator(".ui-datepicker-month").selectOption(monthSelection); // Select the desired month from the month dropdown in the date picker widget
  await page.locator(".ui-datepicker-year").selectOption(yearSelection); // Select the desired year from the year dropdown in the date picker widget
}
const dateLocator =  page.locator(`.ui-state-default[data-date='${desiredDate}']`); // Locate the desired date in the date picker widget using a text selector
await dateLocator.click(); // Click on the desired date to select it in the date picker widget
}};

/* test('Select the date from the date picker and print the selected date', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInputBox=page.locator("#datepicker"); // Click on the date picker input field to open the date picker widget
    await expect(dateInputBox).toBeVisible();
    await dateInputBox.click();
    await page.waitForTimeout(1000); // Wait for 1 second to observe the date picker widget

    const desiredDate = "18"; // Define the desired date to be selected from the date picker widget
    const desireMonth = "January"; // Define the desired month to be selected from the date picker widget
    const desireYear = "2027"; // Define the desired year to be selected from the date picker widget
// Call the function to select the desired date from the date picker widget. Pass the parameters to indicate that it's a future date and the date has not been selected yet
    await selectDateFromDatePicker(page, desiredDate, desireMonth, desireYear, true); 
    const selectedDate = await dateInputBox.inputValue(); // Get the value of the date picker input field after selecting the desired date
    console.log(`## Selected Date: ${selectedDate}`); // Print the selected date from the date picker input field
    await expect(dateInputBox).toHaveValue("01/18/2027"); // Assert that the selected date in the date picker input field matches the expected format "Month Date, Year"
//Approach 1: with fill method
/* await page.fill("#datepicker", "12/25/2026"); // Fill the date picker input field with the desired date in MM/DD/YYYY format
await page.waitForTimeout(2000); // Wait for 2 seconds to observe the selected date in the date picker 
});
*/

test('Select the date from the date picker and print the selected date', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInputBox=page.locator("#txtDate"); // Click on the date picker input field to open the date picker widget
    await expect(dateInputBox).toBeVisible();
    await dateInputBox.click();
    await page.waitForTimeout(1000); // Wait for 1 second to observe the date picker widget

    const desiredDate = "18"; // Define the desired date to be selected from the date picker widget
    const desireMonth = "January"; // Define the desired month to be selected from the date picker widget
    const desireYear = "2027"; // Define the desired year to be selected from the date picker widget
// Call the function to select the desired date from the date picker widget. Pass the parameters to indicate that it's a future date and the date has not been selected yet
    await selectDateFromDatePicker(page, desiredDate, desireMonth, desireYear, true); 
    const selectedDate = await dateInputBox.inputValue(); // Get the value of the date picker input field after selecting the desired date
    console.log(`## Selected Date: ${selectedDate}`); // Print the selected date from the date picker input field
    await expect(dateInputBox).toHaveValue("18/01/2027"); // Assert that the selected date in the date picker input field matches the expected format "Month Date, Year"
});