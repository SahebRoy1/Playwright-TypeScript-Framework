import {test, expect} from '@playwright/test';

test('Read all the data across the table pages', async ({page}) => {
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');
    //await page.setViewportSize({width: 1280, height: 1080});  

//For pagination table, we need to read data rowwise across all the pages. So, we will capture the rows to read data from each page.
 const tableRows = page.locator("table#example tbody tr");

 let hasMorePages = true; // Flag to track if there are more pages to navigate
 while (hasMorePages) {
     const rowsArray = await tableRows.all();
    for (let row of rowsArray) {
        const rowText = await row.innerText();
        console.log(`## Row Data: ${rowText}`);
    }
    await page.waitForTimeout(3000);
    console.log("-------------------------------------------------------");
    // Check if the "Next" button is enabled to navigate to the next page
    const nextButton = page.locator("button:has-text('›')");
    const attributeValue = await nextButton.getAttribute('class');// Get the class attribute value of the "Next" button to check if it contains 'disabled'
    if( attributeValue?.includes('disabled')) { // Check if the "Next" button is disabled by checking its class attribute
        hasMorePages = false;  // No more pages to navigate, exit the loop
    }

    /*if (await nextButton.isDisabled()) { // Click the "Next" button to navigate to the next page
        hasMorePages = false;  
    } */
    else {await nextButton.click();  // Click the "Next" button to navigate to the next page
        
    }
}
});
/*----------------------------------------------------------------------------------------------------------------------------------------------*/

test('Filter the rows from dropdown and verify the rows count', async ({page}) => {
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');
    //await page.setViewportSize({width: 1280, height: 1080});  

    const dropdown = page.locator("#dt-length-0"); // Capture the dropdown element to select the number of rows to display
    await dropdown.selectOption('50'); // Select the option to display 50 rows per page

    await page.waitForTimeout(3000);

 const tableRows = page.locator("table#example tbody tr");
    const rowsArray = await tableRows.all();
    console.log(`## Total number of rows displayed: ${rowsArray.length}`); // Print the total number of rows displayed after selecting the option from the dropdown
    expect(rowsArray.length).toBe(50); // Assert that the number of rows displayed is 25 as selected from the dropdown

});

/*----------------------------------------------------------------------------------------------------------------------------------------------*/

test('Search for specific data in the table', async ({page}) => {
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');
    //await page.setViewportSize({width: 1280, height: 1080});  

    const searchbox = page.locator("#dt-search-0"); // Capture the search box element
    await searchbox.fill("Cara Stevens"); // Fill the search box with the desired text

    await page.waitForTimeout(3000);

 const tableRows = page.locator("table#example tbody tr");
    const rowsArray = await tableRows.all();
    let rowFound = false;  // Flag to track if a row matching the search criteria is found
   if(rowsArray.length > 0) { // Check if any rows are displayed after performing the search
    rowFound = true; // Set the flag to true if rows are found matching the search criteria
    for (let row of rowsArray) {
        const rowText = await row.innerText();
        console.log("rows found matching the search criteria.");
        console.log(`## Row Data: ${rowText}`); // Print the data of the rows displayed after performing the search
    }
    expect(rowFound).toBeTruthy(); // Assert that at least one row is found matching the search criteria
    }
    else {
        console.log("No rows found matching the search criteria."); // Print a message if no rows are found matching the search criteria
    }   
});