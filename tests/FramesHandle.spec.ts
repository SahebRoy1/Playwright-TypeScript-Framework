import {test, expect} from '@playwright/test';

test('Frames Handle', async ({page}) => {
    await page.goto('https://vinothqaacademy.com/iframe/');

    const allFrames = page.frames(); // Get all frames on the page
    console.log(`Total number of frames: ${allFrames.length}`); // Log the total number of frames to the console

/*Approach 1: Using  page.frame() method with name or url
const frame1 = page.frame("employeetable"); // or "const frame1 = page.frame({ name: 'employeetable' })";  
    if (frame1) {
        const frame1Heading = await frame1.locator("h2").textContent();
        console.log(`Frame 1 heading: ${frame1Heading}`);

        const nameTextBOx = frame1.locator("#nameInput"); // Locate the name input field within the frame
        await nameTextBOx.fill("Baibhav Roy"); // Fill the name input field with "Baibhav Roy"
        console.log(await nameTextBOx.inputValue()); // Log the current value of the name input field to the console
        await page.waitForTimeout(2000);

        const tableRows = frame1.locator("#myTable tbody tr"); // Locate all rows in the employee table within the frame
        const rowCount = await tableRows.count(); // Get the count of rows in the employee table
        console.log(`Number of rows in the employee table: ${rowCount}`); // Log the number of rows in the employee table to the console
        console.log("Employee Table Data:"); // Log a header for the employee table data to the console
        for (let i = 0; i < rowCount; i++) {
            const rowData = await tableRows.nth(i).innerText(); // Get the text content of each row in the employee table
            console.log(rowData); // Log the data of each row in the employee table to the console
        }
    } */
//Approach 2: Using  frameLocator() method with name or id  
const frame11 = page.frameLocator("iframe[title='Web Table']"); 
        const frame1Heading = await frame11.locator("h2").textContent();
        console.log(`Frame 1 heading: ${frame1Heading}`);

        const nameTextBOx = frame11.locator("#nameInput"); // Locate the name input field within the frame
        await nameTextBOx.fill("Baibhav Roy"); // Fill the name input field with "Baibhav Roy"
        console.log(await nameTextBOx.inputValue()); // Log the current value of the name input field to the console
        await page.waitForTimeout(2000);

        const tableRows = frame11.locator("#myTable tbody tr"); // Locate all rows in the employee table within the frame
        const rowCount = await tableRows.count(); // Get the count of rows in the employee table
        console.log(`Number of rows in the employee table: ${rowCount}`); // Log the number of rows in the employee table to the console
        console.log("Employee Table Data:"); // Log a header for the employee table data to the console
        for (let i = 0; i < rowCount; i++) {
            const rowData = await tableRows.nth(i).innerText(); // Get the text content of each row in the employee table
            console.log(rowData); // Log the data of each row in the employee table to the console
        }
});

test('Nested Frames Handle', async ({page}) => {
    await page.goto('https://selectorshub.com/iframe-scenario/');

    const allFrames = page.frames(); // Get all frames on the page
    console.log(`Total number of frames: ${allFrames.length}`); // Log the total number of frames to the console
/* Approach 1: Using page.frame() method with name or url
    const frame1 = page.frame({url: "https://selectorshub.com/iframe-and-nested-iframe/"}); // Locate the first frame using its URL
    if (frame1) {
        const childFrames = frame1.childFrames(); // Get all child frames within the first frame
        console.log(`Number of child frames in Frame1: ${childFrames.length}`); // Log the number of child frames in the first frame to the console
        const firstChildFrame = childFrames[0];
        console.log(`First child frame has no. of children: ${firstChildFrame.childFrames().length}`); // Get the first child frame
        const childFrameInputBox = firstChildFrame.locator("div[data-id='cf2b7a5'] input"); // Locate the input box within the first child frame using a specific selector
        await childFrameInputBox.fill("Baibhav Roy");
        console.log(await childFrameInputBox.inputValue()); // Log the current value of the input box in the first child frame to the console
        await page.waitForTimeout(2000);
    }*/

// Approach 2: Using frameLocator() method with name or id
    const frame11 = page.frameLocator("div[data-id='7c5a956'] iframe#pact1"); // Locate the first frame using its URL
    const childFrame = frame11.frameLocator("#pact2"); // Locate the child frame within the first frame using its ID
    const childFrameInputBox = childFrame.locator("div[data-id='cf2b7a5'] input"); // Locate the input box within the child frame using a specific selector
    await childFrameInputBox.fill("Baibhav Roy");
    console.log(await childFrameInputBox.inputValue()); // Log the current value of the input box in the child frame to the console
    await page.waitForTimeout(2000);

});