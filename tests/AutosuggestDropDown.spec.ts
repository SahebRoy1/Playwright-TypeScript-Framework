import{test, expect} from "@playwright/test";

test("Handle Autosuggest DropDown", async ({page}) => {
    // Navigate to the BrowserStack demo website.
    
    await page.goto("https://www.amazon.com/");
    const searchInput = page.locator("input[type='text']");
    await searchInput.fill("smart p");
    // Wait for the autosuggest dropdown to appear.
    await page.waitForTimeout(4000);
    // Capture all the suggestions in the dropdown.
    const suggestions = page.locator("div[role='row']");
    const suggestionCount = await suggestions.count();
    console.log("Total suggestions found:", suggestionCount);
    //const suggestionTexts: string[] = [];
    for (let i = 0; i < suggestionCount; i++) {
        /* ✅ Use innerText() when:
              ✔ Validating UI
              ✔ Checking visible text
              ✔ Working with dropdown/suggestions
              ❌ Avoid using innerText() when:      
                ✔ Performance is a concern
                ✔ You need the full text content, including hidden text
                ✔ You want to manipulate the text content for further processing.
           ✅ Use textContent() when:
              ✔ You need raw data
              ✔ Hidden text matters
              ✔ Performance is important */
        const suggestionText = await suggestions.nth(i).innerText();
        console.log(`Suggestion ${i + 1}:`, suggestionText);
    }
    const allSuggestionTexts = await suggestions.allInnerTexts();
    console.log("All Suggestions:", allSuggestionTexts);
    const allSuggestionTextContents = (await suggestions.allTextContents()).map(text => text.trim());
    console.log("All Suggestion Text Contents:", allSuggestionTextContents);

    const dismissButton = page.locator("input[data-action-type='DISMISS']");
    if (await dismissButton.isVisible()) {
    await dismissButton.click();
    }
    for(let i=0; i<suggestionCount; i++){
        if(await suggestions.nth(i).innerText() === "smart phone"){
            await suggestions.nth(i).click();
            await page.waitForTimeout(5000);
            break;
        }
    }
    /*await page.goto("https://www.flipkart.com/");
    //const closeButton = page.locator("span[class*='b3wTlE']");
    if (await closeButton.isVisible()) {
        await closeButton.click();
    }
    const searchInput = page.locator("input[type='text']").nth(1);
    await searchInput.fill("smart");
    // Wait for the autosuggest dropdown to appear.
    //await page.pause();
    await page.waitForTimeout(7000);
    // Capture all the suggestions in the dropdown.
    const suggestions = page.locator("a>li");
    const suggestionCount = await suggestions.count();
    console.log("Total suggestions found:", suggestionCount); */
        
});