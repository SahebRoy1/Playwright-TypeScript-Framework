import {test, expect} from "@playwright/test"; // Import Playwright test runner helpers: `test` to define a test case and `expect` for assertions.

// Define a test case with a descriptive name and an asynchronous test function.
test("Handle Static Table", async ({page}) => {
    // Navigate to the login page for the OrangeHRM demo app.
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.setViewportSize({width: 1280, height: 1080});

    //capture the table
    const table = page.locator("table[name='BookTable'] tbody");
    //validate the table is visible
    await expect(table).toBeVisible();

    //capture the rows of the table
    const row = table.locator("tr");
    //validate the number of rows in the table. here we are using await, because toHaveCount is an asynchronous assertion which work with element.
    await expect(row).toHaveCount(7);
    //To get the count of the rows in the table
    const rowCount = await row.count();
    console.log("## Total number of rows in the table: " + rowCount);
    //validate the number of rows in the table. here we are not using await,, because tobe works with the value directly, not with the element.
    expect(rowCount).toBe(7);

//capture the columns of the table means we need to capture the first row, because the first row contains the column headers.
    const column = row.locator("th");
    //validate the number of columns in the table. here we are using await, because toHaveCount is an asynchronous assertion which work with element.
    await expect(column).toHaveCount(4);
    //To get the count of the columns in the table
    const columnCount = await column.count();
    console.log("## Total number of columns in the table: " + columnCount);
    //validate the number of columns in the table. here we are not using await,, because tobe works with the value directly, not with the element.
    expect(columnCount).toBe(4);

//capture the data and print of a particular row data. here we are capturing the second row, because the first row contains the column headers.
const secondRowData = row.nth(1).locator("td");
//validate the data of the second row. here we are using await, because toHaveText is an asynchronous assertion which work with element.
await expect(secondRowData).toHaveText(["Learn Selenium", "Amit", "Selenium", "300"]);
//To get the data of the second row, we use allInnerTexts(), because it returns an array of all the visible text of the element in the form of array.
const secondRowDataText = await secondRowData.allInnerTexts();
//Here we are using join() method to join the array elements into a string with a comma and space as a separator. 
// join() method is used to convert the array of text into a single string for better readability in the console output.
console.log("## Data of the second row: " + secondRowDataText.join(", "));

//capture and print all row data except the header row. We do not use the first row because it contains column headers, not actual records.
//const allRowData = row.locator("td");
// row.allInnerTexts() returns a Promise of an array of strings, where each string is the visible text of one <tr> element.
// For this locator, the first array item is the header row text, and the remaining items are the data rows.
// await is required because allInnerTexts() is asynchronous and returns a Promise.
// .slice(1) creates a new array starting from the second element, effectively skipping the header row.
// for...of loops over each row string one by one, giving us each row's visible text for logging.
for (let i of (await row.allInnerTexts()).slice(1)) {
    console.log(`## Data of a row------------: ${i}`);
    // i contains the full visible text for one data row, e.g. "Learn Selenium Amit Selenium 300".
    // This is useful when you want to inspect or assert each row's displayed content without the header row.
}
//Print book names where  author is "Mukesh".
    // We need to check the author column for each row, which is the third column (index 2).
    // We can split the row text into columns using a delimiter (e.g. space) and check the author name.

    const MukeshBooks: string[] = [];
    for (let i of (await row.allInnerTexts()).slice(1)) 
{ // Loop through each data row (excluding the header) to find books by Mukesh.
    const columns: string[] = i.split("\t"); // split() creates a new array from each string value returned by allInnerTexts().
    /*Index 0 → ["LearnJava Selenium Mukesh 500"]
│                     │
│                     └── split(" ") - space is the delimiter, it creates a new array by splitting the string at each space character.
│                               ↓
│                      ["LearnJava","Mukesh","Java","500"] */

    if (columns[1] === "Mukesh") 
    { // Check if the author column matches "Mukesh".
        MukeshBooks.push(columns[0]); // If it matches, add the book name (first column) to the MukeshBooks array.
        console.log(`## Book name where author is ${columns[1]}: ${columns[0]}` ); // Print the book name, which is the first column (index 0).
    }
}
  const noOfBooksByMukesh = MukeshBooks.length; // Get the count of books by Mukesh.
    console.log(`## Total number of books by Mukesh: ${noOfBooksByMukesh}`); // Print the total count of books by Mukesh.
    expect(noOfBooksByMukesh).toBe(2); // Assert that the number of books by Mukesh is 2.
   expect(MukeshBooks).toHaveLength(2); // Assert that the MukeshBooks array has a length of 2, confirming there are 2 books by Mukesh.
  //calculate the total price of all books in the table. The price is in the fourth column (index 3).
    let totalPrice = 0; // Initialize a variable to hold the total price.
    for (let i of (await row.allInnerTexts()).slice(1)) { // Loop through each data row (excluding the header).
        const columns: string[] = i.split("\t"); // Split the row text into columns using a tab delimiter.
        const price: number = parseInt(columns[3]); // Convert the price from string to number using parseInt().
        totalPrice += price; // Add the price to the totalPrice variable.
    }
    console.log(`## Total price of all books: ${totalPrice}`); // Print the total price of all books.

});