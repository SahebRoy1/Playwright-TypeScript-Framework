import { test, expect } from "@playwright/test"; // Import Playwright test runner helpers: `test` to define a test case and `expect` for assertions.

// Define a test case with a descriptive name and an asynchronous test function.
test("Handle Hidden Bootstrap DropDown", async ({ page }) => {
    // Navigate to the login page for the OrangeHRM demo app.
    // `page.goto` loads the specified URL in the browser context.
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Fill the username input field with the login credential.
    // `page.fill` types text into the element matching the selector.
    await page.fill("input[name='username']", "Admin");

    // Fill the password input field with the login credential.
    await page.fill("input[name='password']", "admin123");

    // Click the submit button to log in.
    // `page.click` triggers a click event on the matching button.
    await page.click("button[type='submit']");

    // Locate the PIM menu item by its accessible role and visible name.
    // `getByRole` is used for more resilient, accessibility-aware selectors.
    const pimMenu = page.getByRole('link', { name: 'PIM' });

    // Click the PIM menu link to navigate to the PIM section.
    await pimMenu.click();

    // Locate the third icon element inside the form, which represents the job title dropdown arrow.
    // `locator` builds a selector and `nth(2)` picks the third matching element (0-based index).
    const jobTitleDropdown = page.locator("form i").nth(2);

    // Click the dropdown arrow to open the hidden Bootstrap dropdown.
    await jobTitleDropdown.click();

    // Locate all dropdown option elements using the ARIA role selector.
    // `div[role='option']` targets elements that are defined as options in the dropdown.
    const dropdownOptions = page.locator("div[role='option']");

    // Wait a short time to allow the dropdown options to render on the page.
    // `waitForTimeout` is a simple pause; it is used here because the dropdown rendering is not explicitly synchronized.
    await page.waitForTimeout(5000);

    // Log the number of options found in the dropdown.
    // `dropdownOptions.count()` returns the number of matching elements.
    console.log("Total options found:", await dropdownOptions.count());

    // Iterate through each option and print its text content.
    // This loop inspects the available options for debugging or verification.
    for (let i = 0; i < await dropdownOptions.count(); i++) {
        const optionText = await dropdownOptions.nth(i).innerText();
        console.log(`Option ${i + 1}:`, optionText);
    }

    // Locate the dropdown option that contains the visible text "QA Engineer".
    // `:has-text(...)` is a Playwright text selector useful for finding elements by displayed label.
    const selectOption = page.locator("div[role='option'] span:has-text('QA Engineer')");

    // Click the desired dropdown option to select it.
    await selectOption.click();

    // Pause briefly after selecting the option so the action can complete before the test ends.
    await page.waitForTimeout(5000);

});
