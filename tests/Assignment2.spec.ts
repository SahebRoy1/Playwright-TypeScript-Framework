import {test, expect} from '@playwright/test';

test('Read and print the data uses pagination.Select the checkboxes in each row across all pages', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    //await page.setViewportSize({width: 1280, height: 1080});  

//For pagination table, we need to read data rowwise across all the pages. So, we will capture the rows to read data from each page.
 const tableRows = page.locator("#productTable tbody tr ");
 const locatorOfNoOfPages = page.locator("li a[href='#']");
 console.log(`## Total number of pages: ${await locatorOfNoOfPages.count()}`); // Print the total number of pages available in the pagination table
    for (let i=0; i< await locatorOfNoOfPages.count(); i++  ) { // Loop through each page in the pagination table
        await locatorOfNoOfPages.nth(i).click();
        await page.waitForTimeout(3000);
        const rowsArray = await tableRows.allInnerTexts();
       console.log(`## Page Number: ${i+1} Data: ,${rowsArray} `); // Print the page number and the data of each page in the pagination table
       const checkboxes= page.locator("td > input[type='checkbox']");
       //await page.waitForTimeout(3000);
      const checkboxesArray = await checkboxes.all();
       for(let checkbox of checkboxesArray) {
        await checkbox.click(); // Select the checkboxes in each row across all pages
        await expect(checkbox).toBeChecked(); // Assert that the checkbox is selected
       // await page.waitForTimeout(1000);
       }
        
    } });

/*----------------------------------------------------------------------------------------------------------------------------------------------*/

test('End to end Flight booking test', async ({page}) => {
    await page.goto('https://blazedemo.com/');
    //await page.setViewportSize({width: 1280, height: 1080});

//select the departure city 'Boston' from the dropdown
const departureCityDropdown = page.locator("select[name='fromPort']");
await departureCityDropdown.selectOption('Boston'); // Select the option 'Boston' from the departure city dropdown

//select the destination city 'London' from the dropdown
const destinationCityDropdown = page.locator("select[name='toPort']");
await destinationCityDropdown.selectOption('London'); // Select the option 'London' from the destination city dropdown

//Click on the 'Find Flights' button to search for available flights
const findFlightsButton = page.locator("input[type='submit']");
await findFlightsButton.click();
await page.waitForTimeout(2000);

// Locate all the rows from the result table and extract the flight prices. Store the flight prices in an array and print the total number of flights available and the flight prices.
const flightRows = page.locator("table.table tbody tr");
const flightPrice = flightRows.locator("td:has-text('$')"); // Locate the flight price column in the result table
const flightPricesArray = await flightPrice.allInnerTexts();
console.log(`## Total number of flights available: ${await flightRows.count()}`); // Print the total number of flights available
console.log(`## Flight Prices: ${flightPricesArray}`); // Print the flight prices

//Identify the flight with the lowest price and click on the 'Choose This Flight' button for that flight
const lowestPriceSorted = flightPricesArray.sort();
console.log(`## Lowest Flight Price: ${lowestPriceSorted[0]}`); // Print the lowest flight price
//lowest price  flight full details.
const headers = page.locator("table.table thead tr th"); // Locate the headers of the result table to get the column names
console.log(`## ${(await headers.allInnerTexts()).slice(1)}`); // Print the table headers to understand the structure of the result table
const lowestPriceFlightRow = flightRows.filter({hasText: lowestPriceSorted[0]}); // Locate the row of the flight with the lowest price
console.log(`## ${(await lowestPriceFlightRow.locator("td").allInnerTexts()).slice(1)}`); // Print the full details of the flight with the lowest price
const chooseThisFlightButton = lowestPriceFlightRow.locator("td  input[type='submit']");// Locate the 'Choose This Flight' button for the flight with the lowest price
expect(chooseThisFlightButton).toBeVisible(); // Assert that the 'Choose This Flight' button is visible for the flight with the lowest price
expect(chooseThisFlightButton).toBeEnabled();  // Assert that the 'Choose This Flight' button is enabled for the flight with the lowest price      
await chooseThisFlightButton.click();
await page.waitForTimeout(2000);

//Fill in the required details on the purchase page and click on the 'Purchase Flight' button to complete the flight booking process
const nameInput = page.locator("#inputName");
await nameInput.fill("John Doe");
const addressInput = page.locator("#address");
await addressInput.fill("123 Main Street");
const cityInput = page.locator("#city");    
await cityInput.fill("New York");
const stateInput = page.locator("#state");
await stateInput.fill("NY");
const zipCodeInput = page.locator("#zipCode");
await zipCodeInput.fill("10001");
const cardTypeDropdown = page.locator("#cardType");
await cardTypeDropdown.selectOption('visa');
const creditCardNumberInput = page.locator("#creditCardNumber");
await creditCardNumberInput.fill("4111111111111111");
const creditCardMonthInput = page.locator("#creditCardMonth");
await creditCardMonthInput.fill("12");
const creditCardYearInput = page.locator("#creditCardYear");
await creditCardYearInput.fill("2025");
const nameOnCardInput = page.locator("#nameOnCard");
await nameOnCardInput.fill("John Doe");
const purchaseFlightButton = page.locator("input[type='submit']");
expect(purchaseFlightButton).toBeVisible();
expect(purchaseFlightButton).toBeEnabled();
await page.waitForTimeout(5000);
await purchaseFlightButton.click();
await page.waitForTimeout(3000);
const confirmationMessage = page.locator("h1");
expect(confirmationMessage).toHaveText("Thank you for your purchase today!"); // Assert that the confirmation message is displayed after completing the flight booking process
console.log(`## Confirmation Message: ${await confirmationMessage.innerText()}`); // Print the confirmation message after completing the flight booking process


})