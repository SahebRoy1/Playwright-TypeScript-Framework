import { test, expect } from "@playwright/test";

test("Expect Poll DropDown example", async ({ page }) => {

    // Navigate to website
    await page.goto("https://bstackdemo.com/");

    // Common locators
    const priceLocator = page.locator("div[class='val']");
    const titleLocator = page.locator("p[class$='title']");

    // Capture initial prices and titles
    const initialPriceText = await priceLocator.allTextContents();
    const initialProductTitleText = await titleLocator.allTextContents();

    // Create dynamic product-price mapping
    const initialMap: { [key: string]: string } = {};

    for (let i = 0; i < initialProductTitleText.length; i++) {

        initialMap[initialProductTitleText[i]] = initialPriceText[i];

        console.log(
            "Initial mapping - Product:",
            initialProductTitleText[i],
            "Price:",
            initialPriceText[i]
        );
    }

    // Dropdown locator
    const dropdown = page.locator("div[class='sort'] > select");

    await expect(dropdown).toBeVisible();
    await expect(dropdown).toBeEnabled();

    // Select sorting option
    await dropdown.selectOption("Lowest to highest");

    // Wait dynamically until prices refresh
    await expect.poll( // Poll until the first price text changes, indicating the UI has updated after sorting

        async () => {
            return await priceLocator.first().textContent(); // Get the text content of the first price element
        },

        {
            message: "Prices should refresh after sorting", // Custom message for better debugging
            timeout: 10000
        }

    ).not.toBe(initialPriceText[0]); // Ensure the first price has changed from the initial value, indicating the sort has taken effect

    // Capture sorted data
    const sortedPrices = await priceLocator.allTextContents();
    const sortedTitles = await titleLocator.allTextContents();

    console.log("Sorted Prices:", sortedPrices);
    console.log("Sorted Titles:", sortedTitles);

    // Validate product-price mapping remains correct
    for (let i = 0; i < sortedPrices.length; i++) {

        console.log(
            "Sorted Product:",
            sortedTitles[i],
            "Price:",
            sortedPrices[i]
        );

        expect(sortedPrices[i]).toBe(initialMap[sortedTitles[i]]);
    }

    // Validate prices are sorted low to high
    for (let i = 1; i < sortedPrices.length; i++) {

        const currentPrice = parseFloat(
            sortedPrices[i].replace("$", "")
        );

        const previousPrice = parseFloat(
            sortedPrices[i - 1].replace("$", "")
        );

        expect(currentPrice).toBeGreaterThanOrEqual(previousPrice);
    }

    // Lowest product details
    const lowestPriceText = await priceLocator.first().textContent();
    const lowestProductTitle = await titleLocator.first().textContent();

    console.log("Lowest price product:", lowestProductTitle);
    console.log("Lowest price:", lowestPriceText);

    // Highest product details
    const highestPriceText = await priceLocator.last().textContent();
    const highestProductTitle = await titleLocator.last().textContent();

    console.log("Highest price product:", highestProductTitle);
    console.log("Highest price:", highestPriceText);
});