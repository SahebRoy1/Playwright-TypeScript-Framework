import {test,expect} from "@playwright/test";

test("DropDown Assignment", async ({page}) => {
    // Navigate to the BrowserStack demo website.
    await page.goto("https://bstackdemo.com/");

    // Locate all price elements before sorting and capture their text values.
    // We use this before sorting so we can compare later and verify the correct product-price pairing.
    const initialPriceValue = page.locator("div[class='val']");
    const initialPriceText = await initialPriceValue.allTextContents();

    // Locate all product title elements before sorting and capture their text values.
    const initialProductTitle = page.locator("p[class$='title']");
    const initialProductTitleText = await initialProductTitle.allTextContents();

    // Create a dynamic map from product title to price.
    // This is not hard coded; it uses the current UI data before sorting.
    const initialMap: { [key: string]: string } = {};
    for (let i = 0; i < initialProductTitleText.length; i++) {
        initialMap[initialProductTitleText[i]] = initialPriceText[i];
        console.log("Initial mapping - Product Title:", initialProductTitleText[i], "Price:", initialPriceText[i]);
    }

    // Find and interact with the sort dropdown.
    const dropdown = page.locator("div[class='sort']>select");
    await expect(dropdown).toBeVisible(); // Ensure the dropdown is visible.
    await expect(dropdown).toBeEnabled(); // Ensure the dropdown is enabled.
    await dropdown.selectOption("Lowest to highest"); // Sort by lowest price.

    // Wait for the UI to update after sorting.
    await page.waitForTimeout(4000);

    // Capture the sorted price values after selecting the sort option.
    const priceValue = page.locator("div[class='val']");
    const priceText = await priceValue.allTextContents();
    console.log("Price values are:", priceText);

    // Capture the sorted product titles after selecting the sort option.
    const productTitle = page.locator("p[class$='title']");
    const productTitleText = await productTitle.allTextContents();
    console.log("Product titles are:", productTitleText);

    // Loop through the sorted product list and validate that each product title still has the same price.
    // This ensures the title-price relationship remains correct after sorting.
    for (let i = 0; i < priceText.length; i++) {
        console.log("Price:", priceText[i], "Product Title:", productTitleText[i]);
        expect(priceText[i]).toBe(initialMap[productTitleText[i]]);
    }

    // Verify that the price list is sorted from lowest to highest.
    for (let i = 1; i < priceText.length; i++) {
        const currentPrice = parseFloat(priceText[i].replace('$', ''));
        const previousPrice = parseFloat(priceText[i - 1].replace('$', ''));
        expect(currentPrice).toBeGreaterThanOrEqual(previousPrice);
    }

    // Log the first and last products and their prices for additional visibility.
    const lowestPrice = page.locator("div[class='val']").first();
    const lowestPriceText = await lowestPrice.textContent();
    const firstProductTitle = page.locator("p[class$='title']").first();
    const firstProductTitleText = await firstProductTitle.textContent();
    console.log("Lowest price product is:", firstProductTitleText);

    const lastProductTitle = page.locator("p[class$='title']").last();
    const lastProductTitleText = await lastProductTitle.textContent();
    console.log("Highest price product is:", lastProductTitleText);

    console.log("Lowest price is:", lowestPriceText);
    const highestPrice = page.locator("div[class='val']").last();
    const highestPriceText = await highestPrice.textContent();
    console.log("Highest price is:", highestPriceText);
});