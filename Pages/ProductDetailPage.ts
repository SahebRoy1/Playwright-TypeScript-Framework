import {Locator, Page} from "@playwright/test";

export class ProductDetailPage {
   private readonly page: Page;
   private readonly productTitle: Locator;
   private readonly productPrice: Locator;
   private readonly productDescription: Locator;
   private readonly productImage: Locator;
   private readonly addToCartButton: Locator;
   private readonly backButton: Locator;
   private readonly starRating: Locator;
   private readonly reviewCount: Locator;

   constructor(page: Page) {
      this.page = page;
      this.productTitle = page.locator("h2.name");
      this.productPrice = page.locator(".price-container h3");
      this.productDescription = page.locator("p.description-text");
      this.productImage = page.locator(".product-image img");
      this.addToCartButton = page.locator("a.btn-success:has-text('Add to cart')");
      this.backButton = page.locator("a.btn-default:has-text('Back')");
      this.starRating = page.locator(".glyphicon-star");
      this.reviewCount = page.locator("text=/reviews/");
   }

   async getProductTitle() {
      return await this.productTitle.textContent();
   }

   async getProductPrice() {
      return await this.productPrice.textContent();
   }

   async getProductDescription() {
      return await this.productDescription.textContent();
   }

   async clickAddToCart() {
      await this.addToCartButton.click();
   }

   async clickBackButton() {
      await this.backButton.click();
   }

   async getStarRating() {
      return await this.starRating.count();
   }

   async getProductDetails() {
      return {
         title: await this.getProductTitle(),
         price: await this.getProductPrice(),
         description: await this.getProductDescription(),
         rating: await this.getStarRating()
      };
   }

   async isProductImageVisible() {
      return await this.productImage.isVisible();
   }

   async isAddToCartButtonVisible() {
      return await this.addToCartButton.isVisible();
   }
}
