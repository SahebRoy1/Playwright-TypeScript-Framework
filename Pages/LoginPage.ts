import {Locator, Page} from "@playwright/test";

export class LoginPage {
   // 1. Declare properties with explicit Playwright types
   private readonly page: Page;
   private readonly usernameField: Locator;
   private readonly passwordField: Locator;
   private readonly loginButton: Locator;
   private readonly logoutButton: Locator;
   private readonly loginLink: Locator;
   private readonly closeButton: Locator;
   private readonly errorMessage: Locator;

    // 2. Initialize locators inside the constructor

   // The constructor is a special method that runs automatically the exact moment you create a new instance of a class using the new keyword
   //Why we pass it (The Technical Reasons):Context Sharing: It ensures that your Test File (.spec.ts) and your Page Object File (.ts) are talking to the exact same browser tab. If you open an app in your test, passing page allows the POM file to see that exact same open app.Dependency Injection: This is a clean programming pattern. Instead of the Page Object trying to open its own heavy browser window secretly, the test script opens it and safely passes (injects) control down to the Page Object.
   //"We assign this.page = page to store the reference of that specific browser tab as an instance property of our class.
   //Inside a TypeScript class, variables declared at the very top (outside of any methods) are called Class Properties or Instance Variables.Methods inside that same class cannot see those top-level properties automatically. You must use this. to tell the code: "Look at the top of this specific class to find that variable."
   //// 'this.page' means: "Take the value from the parameter and save it into
    // the 'page' variable belonging to THIS class instance."
   constructor(page: Page) {
      this.page = page;
      this.usernameField = page.locator('#loginusername');
      this.passwordField = page.locator('#loginpassword');
      this.loginButton = page.locator("button:has-text('Log in')");
      this.logoutButton = page.locator("a:has-text('Log out')");
      this.loginLink =  page.locator("a:has-text('Log in')");
      this.closeButton = page.locator("button:has-text('Close')");
      this.errorMessage = page.locator(".alert-danger");
   }

   // 3. Define page actions (Methods)
   async navigateTo(url: string = "https://demoblaze.com/index.html") {
      await this.page.goto(url);
   }

   async clickLoginLink() {
      await this.loginLink.click();
   }

   async enterUsername(username: string) {
      await this.usernameField.fill(username);
   }

   async enterPassword(password: string) {
      await this.passwordField.fill(password);
   }

   async clickLoginButton() {
      await this.loginButton.click();
   }

   async login(username: string, password: string) {
      await this.clickLoginLink();
      await this.enterUsername(username);
      await this.enterPassword(password);
      await this.clickLoginButton();
   }
  async clicklogoutButton() {
   await this.logoutButton.click();
  }

   async closeLoginModal() {
      await this.closeButton.click();
   }

   async isLoginModalVisible() {
      return await this.usernameField.isVisible();
   }

   async getErrorMessage() {
      return await this.errorMessage.textContent();
   }
}
