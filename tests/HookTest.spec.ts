
/* Script - 
#OPen App - BeforeAll

#Login - BeforeEach
Find Products - Test1 
#Logout - AfterEach

#Login - BeforeEach
Add Products to Cart - Test2
#Logout - AfterEach

Close App - AfterAll  
 */

import {test,Page, expect} from "@playwright/test";
test.describe.configure({mode: "serial"}); // Configure the test suite to run tests in serial

let page:Page; // Global variable to hold the page instance

test.beforeAll(async ({browser}) => { 
    page = await browser.newPage(); // Initialize the page instance before all tests
    console.log("Before All Executed");
});

test.beforeEach(async () => {
    await page.goto("https://demoblaze.com/");
    const LoginButton = page.locator("#login2");
    await expect(LoginButton).toBeVisible();
    await LoginButton.click();

    const UsernameInput = page.locator("#loginusername");
    await UsernameInput.fill("Roy1");
    const PasswordInput = page.locator("#loginpassword");
    await PasswordInput.fill("Roy123");
    const LoginSubmitButton = page.locator("button:has-text('Log in')");
    await LoginSubmitButton.click();
    console.log("Before Each Executed");
});

test("Find All Products", async ({}, testInfo) => {

 expect.poll(async () => {
    return await page.locator("#nameofuser").innerText(); // Polling to check if the username appears after login
},
{message: "Username did not appear", timeout: 5000
    
}) .toBe("Welcome Roy1");

    const Products = page.locator("div.card-block");
    await expect(Products).toHaveCount(9);
     console.log(`Worker ID1: ${testInfo.workerIndex} - Test ID1: ${testInfo.parallelIndex}`);
    console.log("Test 1 Executed");
});
//--------------------------------------------------------------------------------------------------------------//
test("Add Product to Cart", async ({}, testInfo) => {
    expect.poll(async () => {
    return await page.locator("#nameofuser").innerText();
},
{message: "Username did not appear", timeout: 5000
    
}) .toBe("Welcome Roy1");

const ProductLink = page.locator("a:has-text('Samsung galaxy s6')");
await ProductLink.click();
expect( await page.locator("h2").innerText()).toBe("Samsung galaxy s6");    

page.once("dialog", async (dialog) => {
    expect(dialog.message()).toBe("Product added");
    await dialog.accept();
 });
const AddToCartButton = page.locator("a:has-text('Add to cart')");
await expect(AddToCartButton).toBeVisible();
await AddToCartButton.click();
 console.log(`Worker ID2: ${testInfo.workerIndex} - Test ID2: ${testInfo.parallelIndex}`);
console.log("Test 2 Executed");
});

test.afterEach(async () => {
    const LogoutButton = page.locator("#logout2"); 
    await expect(LogoutButton).toBeVisible();
    await LogoutButton.click();
    console.log("After Each Executed");
   
});

test.afterAll(async () => {
    await page.close();
    console.log("After All Executed");
});

