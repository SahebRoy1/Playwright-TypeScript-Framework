import {test, expect} from "@playwright/test";

test("Verify Chrome CPU load in Dynamic Table", async ({page}) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    //await page.setViewportSize({width: 1280, height: 1080});

// Capture the table body element
    const tableBody = page.locator("table.table tbody");
// Validate that the table body is visible
    await expect(tableBody).toBeVisible();
// Capture all rows in the table body
    const rows = tableBody.locator("tr");
// Validate that there are 4 rows in the table
    await expect(rows).toHaveCount(4);
// For Chrome process get value of CPU load from the table
   const chromeRow = rows.filter({hasText: "Chrome"});
   const cpuLoad: string = await chromeRow.locator("td").filter({hasText: "%"}).innerText();
   console.log(`## CPU Load for Chrome: ${cpuLoad}`);

// Alternative way to get CPU load for Chrome process
/* const rowLocatorArray = await rows.all();
for (let row of rowLocatorArray) {
    let chromeText = await row.locator("td").nth(0).innerText();
    if (chromeText.toLowerCase() === "chrome") {
        let cpuLoad = await row.locator("td", {hasText: "%"}).innerText();
        console.log(`## CPU Load for Chrome: ${cpuLoad}`);
    }
} */

// Compare CPU Load value with value in the yellow label.
    const yellowLabel = page.locator("p#chrome-cpu");
    const yellowLabelText: string = await yellowLabel.innerText();
    console.log(`## Yellow Label Text: ${yellowLabelText}`);
    if (yellowLabelText.includes(cpuLoad)) {
        console.log(`Yellow label text contains 'CPU Load Value'- ${cpuLoad} -> Test PASSED`); } 
    else {        console.log(`Yellow label text doesn't contain 'CPU Load Value'- ${cpuLoad} -> Test FAILED`); }
   // Assertion to validate that yellow label text contains CPU Load value
    expect(yellowLabelText).toContain(cpuLoad);
    //await page.waitForTimeout(3000);

// Capture and validate Memory Size of Firefox process: 35.8 MB
 const firefoxRow = rows.filter({hasText: "Firefox"});
 // Extract the memory size from Firefox row by filtering for a cell containing "MB" (as a complete word, not part of another unit like "MB/s")
 // \b = word boundary. It checks: start/end of word and $ = end of string. This ensures we match "MB" as a standalone unit at the end of the string, not as part of another word or unit.MB must be at END of the string to avoid matching "MB/s" or similar patterns.
 const memorySize: string = await firefoxRow.locator("td").filter({hasText: /\bMB$/}).innerText();
 console.log(`## Memory Size for Firefox: ${memorySize}`);

 // Capture and validate Network speed of Chrome process
 const networkSpeed = await chromeRow.locator("td").filter({hasText: /\bMbps$/}).innerText();
 console.log(`## Network Speed for Chrome: ${networkSpeed}`);

  // Capture and validate Disk space of Firefox process: 0.28 MB/s
 const diskSpace = await firefoxRow.locator("td").filter({hasText: /\bMB\/s$/}).innerText();
 console.log(`## Disk Space for Firefox: ${diskSpace}`);
});
