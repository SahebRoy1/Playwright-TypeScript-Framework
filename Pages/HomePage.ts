import {Locator, Page} from "@playwright/test";

export class HomePage {
   private readonly page: Page;
   private readonly cartLink: Locator;
   private readonly productList: Locator;
   private readonly productName: Locator;
   private readonly productPrice: Locator;
   private readonly addToCartButton: Locator;
   private readonly previousButton: Locator;
   private readonly nextButton: Locator;
   private readonly categoryLinks: Locator;
   private readonly userNameDisplay: Locator;
   private readonly logoutLink: Locator;

   constructor(page: Page) {
      this.page = page;
      this.cartLink = page.locator("a:has-text('Cart')");
      this.productList = page.locator(".card");
      this.productName = page.locator("h4.card-title");
      this.productPrice = page.locator("h5");
      this.addToCartButton = page.locator("a:has-text('Add to cart')");
      this.previousButton = page.locator("button#prev2");
      this.nextButton = page.locator("button#next2");
      this.categoryLinks = page.locator("a.list-group-item");
      this.userNameDisplay = page.locator("id=nameofuser");
      this.logoutLink = page.locator("a:has-text('Log out')");
   }

   async navigateTo(url: string = "https://demoblaze.com/index.html") {
      await this.page.goto(url);
   }

   async getProductCount() {
      return await this.productList.count();
   }

   async getProductByName(productName: string) {
      return this.page.locator(`.card:has(h4:has-text('${productName}'))`);
   }

   async selectProductByName(productName: string) {
      const product = this.getProductByName(productName);
      await product.click();
   }

   async clickAddToCart() {
      await this.addToCartButton.click();
   }

   async addProductToCart(productName: string) {
      await this.selectProductByName(productName);
      await this.clickAddToCart();
   }

   async clickCart() {
      await this.cartLink.click();
   }

   async selectCategory(categoryName: string) {
      await this.page.locator(`text=${categoryName}`).click();
   }

   async clickNextPage() {
      await this.nextButton.click();
   }

   async clickPreviousPage() {
      await this.previousButton.click();
   }

   async getAllProductNames() {
      return await this.productName.allTextContents();
   }

   async getAllProductPrices() {
      return await this.productPrice.allTextContents();
   }

   async isUserLoggedIn() {
      return await this.userNameDisplay.isVisible();
   }

   async getUserName() {
      return await this.userNameDisplay.textContent();
   }

   async logout() {
      await this.logoutLink.click();
   }
}
