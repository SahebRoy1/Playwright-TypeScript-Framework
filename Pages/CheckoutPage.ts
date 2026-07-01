import {Locator, Page} from "@playwright/test";

export class CheckoutPage {
   private readonly page: Page;
   private readonly firstNameField: Locator;
   private readonly lastNameField: Locator;
   private readonly cityField: Locator;
   private readonly cardField: Locator;
   private readonly monthField: Locator;
   private readonly yearField: Locator;
   private readonly purchaseButton: Locator;
   private readonly closeButton: Locator;
   private readonly confirmationMessage: Locator;
   private readonly orderIdText: Locator;
   private readonly totalAmountDisplay: Locator;

   constructor(page: Page) {
      this.page = page;
      this.firstNameField = page.locator("id=name");
      this.lastNameField = page.locator("id=country");
      this.cityField = page.locator("id=city");
      this.cardField = page.locator("id=card");
      this.monthField = page.locator("id=month");
      this.yearField = page.locator("id=year");
      this.purchaseButton = page.locator("button:has-text('Purchase')");
      this.closeButton = page.locator("button:has-text('Close')");
      this.confirmationMessage = page.locator(".sweet-alert h2");
      this.orderIdText = page.locator(".sweet-alert .lead");
      this.totalAmountDisplay = page.locator("text=/Amount:/");
   }

   async enterFirstName(firstName: string) {
      await this.firstNameField.fill(firstName);
   }

   async enterLastName(lastName: string) {
      await this.lastNameField.fill(lastName);
   }

   async enterCity(city: string) {
      await this.cityField.fill(city);
   }

   async enterCardNumber(cardNumber: string) {
      await this.cardField.fill(cardNumber);
   }

   async enterMonth(month: string) {
      await this.monthField.fill(month);
   }

   async enterYear(year: string) {
      await this.yearField.fill(year);
   }

   async fillCheckoutForm(firstName: string, lastName: string, city: string, card: string, month: string, year: string) {
      await this.enterFirstName(firstName);
      await this.enterLastName(lastName);
      await this.enterCity(city);
      await this.enterCardNumber(card);
      await this.enterMonth(month);
      await this.enterYear(year);
   }

   async clickPurchase() {
      await this.purchaseButton.click();
   }

   async purchase(firstName: string, lastName: string, city: string, card: string, month: string, year: string) {
      await this.fillCheckoutForm(firstName, lastName, city, card, month, year);
      await this.clickPurchase();
   }

   async closeConfirmation() {
      await this.closeButton.click();
   }

   async getConfirmationMessage() {
      return await this.confirmationMessage.textContent();
   }

   async getOrderId() {
      return await this.orderIdText.textContent();
   }

   async isConfirmationModalVisible() {
      return await this.confirmationMessage.isVisible();
   }

   async getOrderDetails() {
      return {
         message: await this.getConfirmationMessage(),
         orderId: await this.getOrderId()
      };
   }
}
