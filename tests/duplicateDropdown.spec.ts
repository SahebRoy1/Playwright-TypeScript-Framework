import {test, expect} from '@playwright/test'; // Import Playwright test functions and assertion helpers from the Playwright testing library.

test('verify Duplicate DropDown', async ({page}) => // Define a test case named 'verify Duplicate DropDown' and declare the async function that receives a Playwright page object.
{
    await page.goto('https://testautomationpractice.blogspot.com/'); // Navigate the browser page to the test automation practice website.
    await page.setViewportSize({ // Set the browser viewport dimensions to a fixed width and height for consistent rendering.
        width: 1920, // Set the viewport width to 1920 pixels.
        height: 1080 // Set the viewport height to 1080 pixels.
    });
    const options =  page.locator('#colors > option'); // Find all <option> elements inside the dropdown with the '#colors' selector and store the locator.
    console.log('No. of options present in dropdown are: ' , await options.count()); // Log the total number of dropdown options by counting the locator results.
    const optiontext:string[]= (await options.allTextContents()).map(option => option.trim()); // Retrieve all option text values, trim whitespace, and store them in a string array.

    const uniqueOptions = new Set(); // Create a Set to store unique dropdown option text values.

    const duplicateOptions:string[] = []; // Create an array to store any duplicate option text values found.

    for (const option of optiontext) { // Iterate through each option text value in the extracted array.
        if (uniqueOptions.has(option)) { // Check whether the current option text is already present in the Set of unique values.
            duplicateOptions.push(option); // If it is already present, record the text as a duplicate by pushing it into the duplicate array.
        } else {
            uniqueOptions.add(option); // If it is not present, add the option text to the Set of unique values.
        }
    }
    console.log('Unique options in dropdown are: ' , Array.from(uniqueOptions)); // Log the list of unique dropdown options converted from the Set to an array.
    expect(duplicateOptions.length).toBeGreaterThan(0); // Assert that at least one duplicate value exists in the extracted option text array.
    //expect(Array.from(uniqueOptions).length).toBe(await options.count()); // Optionally assert that all options are unique by comparing unique count to total count.
});