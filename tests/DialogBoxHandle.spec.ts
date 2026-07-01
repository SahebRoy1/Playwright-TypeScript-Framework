import {test, expect} from "@playwright/test";

test("Confirm Dialog Handle", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
// Always listen for the dialog event before triggering the confirm dialog
    page.on("dialog",  async (dialog) => { // Listen for the dialog event
        console.log(`Dialog type: ${dialog.type()}`); // Log the dialog type to the console
        expect(dialog.type()).toBe("confirm"); // Assert that the dialog type is "confirm"
        console.log(`Dialog message: ${dialog.message()}`); // Log the dialog message to the console
        expect(dialog.message()).toBe("Press a button!"); // Assert that the dialog message is "Press a button!"
         await page.waitForTimeout(2000); 
        // await dialog.accept(); // Accept the confirm dialog
        await dialog.dismiss();
    });

     const confirmButton = page.locator("#confirmBtn"); // Locate the button that triggers the confirm dialog
        await confirmButton.click(); 
});

test("Alert Dialog Handle", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
// Always listen for the dialog event before triggering the confirm dialog
    page.on("dialog",  async (dialog) => { // Listen for the dialog event
        console.log(`Dialog type: ${dialog.type()}`); // Log the dialog type to the console
        expect(dialog.type()).toBe("alert"); // Assert that the dialog type is "alert"
        console.log(`Dialog message: ${dialog.message()}`); // Log the dialog message to the console
        expect(dialog.message()).toBe("I am an alert box!"); // Assert that the dialog message is "I am an alert box!"
         await page.waitForTimeout(2000); 
        await dialog.accept(); // Accept the confirm dialog(Select "OK" in the alert dialog)
    });

     const alertButton = page.locator("#alertBtn"); // Locate the button that triggers the confirm dialog
        await alertButton.click(); 
});

test("Prompt Dialog Handle", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
// Always listen for the dialog event before triggering the confirm dialog
    page.on("dialog",  async (dialog) => { // Listen for the dialog event
        console.log(`Dialog type: ${dialog.type()}`); // Log the dialog type to the console
        expect(dialog.type()).toBe("prompt"); // Assert that the dialog type is "prompt"
        console.log(`Dialog message: ${dialog.message()}`); // Log the dialog message to the console
        expect(dialog.message()).toBe("Please enter your name:"); // Assert that the dialog message is "Please enter your name:"
       await page.waitForTimeout(5000);
        await dialog.accept("BaibhavRoy"); // Accept the confirm dialog(Select "OK" in the alert dialog) and enter "Baibhav Roy" in the prompt dialog's input field
    });

     const promptButton = page.locator("#promptBtn"); // Locate the button that triggers the prompt dialog
     await promptButton.click(); 

     const resultText = page.locator("#demo"); // Locate the element that displays the result of the prompt dialog
     console.log(`Result text: ${await resultText.textContent()}`); // Log the result text to the console
        await expect(resultText).toHaveText("Hello BaibhavRoy! How are you today?"); // Assert that the result text is "Hello Baibhav Roy! How are you today?"
});