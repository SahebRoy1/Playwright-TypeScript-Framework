import {Locator, Page} from "@playwright/test";

export class CartPage {
   private readonly page: Page;
   private readonly cartTable: Locator;
   private readonly cartItems: Locator;
   private readonly deleteButtons: Locator;
   private readonly totalPrice: Locator;
   private readonly placeOrderButton: Locator;
   private readonly emptyCartMessage: Locator;
   private readonly productNameColumn: Locator;
   private readonly priceColumn: Locator;
   private readonly quantityColumn: Locator;

   constructor(page: Page) {
      this.page = page;
      this.cartTable = page.locator("table.table");
      this.cartItems = page.locator("tbody tr");
      this.deleteButtons = page.locator("a.btn-danger");
      this.totalPrice = page.locator("#totalp");
      this.placeOrderButton = page.locator("button:has-text('Place Order')");
      this.emptyCartMessage = page.locator("text=The cart is empty");
      this.productNameColumn = page.locator("tbody tr td:nth-child(2)");
      this.priceColumn = page.locator("tbody tr td:nth-child(3)");
      this.quantityColumn = page.locator("tbody tr td:nth-child(4)");
   }

   async getCartItemCount() {
      return await this.cartItems.count();
   }

   async getCartItems() {
      return await this.productNameColumn.allTextContents();
   }

   async getCartPrices() {
      return await this.priceColumn.allTextContents();
   }

   async getTotalPrice() {
      return await this.totalPrice.textContent();
   }

   async deleteCartItem(index: number) {
      const deleteButton = this.deleteButtons.nth(index);
      await deleteButton.click();
   }

   async deleteItemByName(productName: string) {
      const row = this.page.locator(`tbody tr:has-text('${productName}')`);
      const deleteButton = row.locator("a.btn-danger");
      await deleteButton.click();
   }

   async clickPlaceOrder() {
      await this.placeOrderButton.click();
   }

   async isCartEmpty() {
      return await this.emptyCartMessage.isVisible();
   }

   async isPlaceOrderButtonVisible() {
      return await this.placeOrderButton.isVisible();
   }

   async verifyItemInCart(productName: string) {
      const item = this.page.locator(`tbody tr:has-text('${productName}')`);
      return await item.isVisible();
   }
}
