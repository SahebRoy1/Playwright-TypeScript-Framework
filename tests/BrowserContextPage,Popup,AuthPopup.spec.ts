import {test,expect,chromium,Page} from '@playwright/test';

test('Browser Context page handle', async () => {
  const browser = await chromium.launch(); // Launch a new browser instance
  const context = await browser.newContext();// Create a new browser context
  const page = await context.newPage();// Create a new page in the browser context
  await page.goto('https://testautomationpractice.blogspot.com/'); // Navigate to a website

    // Get the page title and assert it
    const title = await page.title();
    console.log('Page Title:', title);
    expect(title).toBe('Automation Testing Practice');

    // Get the page URL and assert it
    const url = page.url();
    console.log('Page URL:', url);
    expect(url).toBe('https://testautomationpractice.blogspot.com/');

    const newTabButton = page.locator("button:has-text('New Tab')");
    
    // Listen for the new page event
    const [childPage] = await Promise.all([ 
      context.waitForEvent('page'), // Wait for the new page to open
      newTabButton.click() // Click the button to open a new tab
    ]);
    // Wait for the new page to load
    await childPage.waitForLoadState();
    // Get the title of the new page and assert it
    const newPageTitle = await childPage.title();
    console.log('New Page Title:', newPageTitle);
    expect(newPageTitle).toBe('SDET-QA Blog');
    // Close the browser
    await browser.close();
});

test('Browser Context popup handle', async () => {
  const browser = await chromium.launch(); // Launch a new browser instance
  const context = await browser.newContext();// Create a new browser context
  const page = await context.newPage();// Create a new page in the browser context
  await page.goto('https://testautomationpractice.blogspot.com/'); // Navigate to a website

    // Get the page title and assert it
    const title = await page.title();
    console.log('Page Title:', title);
    expect(title).toBe('Automation Testing Practice');

    // Get the page URL and assert it
    const url = page.url();
    console.log('Page URL:', url);
    expect(url).toBe('https://testautomationpractice.blogspot.com/');

    const PopUpButton = page.locator("button:has-text('Popup Windows')");
    
    // Listen for the new page event
    const [childPage] = await Promise.all([ 
      page.waitForEvent('popup'), // Wait for the new page to open
      PopUpButton.click() // Click the button to open a new popup
    ]);
    // Wait for the new page to load
    await childPage.waitForLoadState();
    // Get the title of the new page and assert it
    const newPageTitle = await childPage.title();
    console.log('New Page Title:', newPageTitle);
    expect(newPageTitle).toBe('Selenium');

     const newPageUrl = await childPage.url();
    console.log('New Page URL:', newPageUrl);
    expect(newPageUrl).toBe('https://www.selenium.dev/');

    const noOfPages:Page[] = context.pages();
    console.log('Number of open pages:', noOfPages.length);

    for (const page of noOfPages) {
      console.log('Pages Title:', await page.title());

      if ((await page.title()).includes('Playwright')) {
        const downLoadButton = page.locator("span:has-text('Downloads')");
        await downLoadButton.click();
        await page.waitForTimeout(5000); // Wait for 5 seconds to observe the click action
      }
    }
    // Close the browser
    //await browser.close();
});

 // Test case for handling authentication pop-up
test('Authentication PopUP Handle', async () => {
  const browser = await chromium.launch(); // Launch a new browser instance
  /* Approach 1: Modern way by Creating a new browser context with HTTP authentication credentials
  const context = await browser.newContext({ 

    httpCredentials: {
      username: 'admin', // Replace with your username
      password: 'admin'  // Replace with your password
    }
  }); 
const page = await context.newPage();// Create a new page in the browser context
await page.goto('https://the-internet.herokuapp.com/basic_auth');   // Navigate to a website*/

 //Approach 2: old way by embedding credentials in the URL
const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');
  await page.waitForTimeout(5000); // Wait for 5 seconds to observe the page load

    // Get the page title and assert it
    const title = await page.title();
    console.log('Page Title:', title);
   expect(title).toBe('The Internet');

   const successMessage = await page.locator('p').innerText();
   console.log('Success Message:', successMessage);
   expect(successMessage).toContain('Congratulations!');
});