import {test, expect} from "@playwright/test";
import {LoginPage, HomePage, CartPage, CheckoutPage, ProductDetailPage} from "../Pages/index";

test.describe("E-Commerce POM Example Tests", () => {

   let loginPage: LoginPage;
   let homePage: HomePage;
   let cartPage: CartPage;
   let checkoutPage: CheckoutPage;
   let productDetailPage: ProductDetailPage;

   test.beforeEach(async ({page}) => {
      loginPage = new LoginPage(page);
      homePage = new HomePage(page);
      cartPage = new CartPage(page);
      checkoutPage = new CheckoutPage(page);
      productDetailPage = new ProductDetailPage(page);
      
      await homePage.navigateTo();
   });

   test("Login with valid credentials", async () => {
      await loginPage.clickLoginLink();
      expect(await loginPage.isLoginModalVisible()).toBeTruthy();
      
      await loginPage.login("testuser", "testpass123");
      // Add your assertion here
   });

   test("Browse products on home page", async () => {
      const productCount = await homePage.getProductCount();
      expect(productCount).toBeGreaterThan(0);

      const productNames = await homePage.getAllProductNames();
      console.log("Available products:", productNames);
   });

   test("Select product by category", async () => {
      await homePage.selectCategory("Phones");
      const productCount = await homePage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
   });

   test("Add product to cart", async () => {
      // Select a product and add to cart
      await homePage.selectCategory("Laptops");
      const productNames = await homePage.getAllProductNames();
      
      if(productNames.length > 0) {
         await homePage.addProductToCart(productNames[0]);
      }
   });

   test("Verify cart items", async () => {
      // Add product to cart
      await homePage.selectCategory("Phones");
      const productNames = await homePage.getAllProductNames();
      if(productNames.length > 0) {
         await homePage.addProductToCart(productNames[0]);
      }

      // Navigate to cart
      await homePage.clickCart();
      
      const cartItemCount = await cartPage.getCartItemCount();
      expect(cartItemCount).toBeGreaterThan(0);

      const cartItems = await cartPage.getCartItems();
      console.log("Cart items:", cartItems);
   });

   test("Delete item from cart", async () => {
      // Add product to cart
      await homePage.selectCategory("Phones");
      const productNames = await homePage.getAllProductNames();
      if(productNames.length > 0) {
         await homePage.addProductToCart(productNames[0]);
      }

      // Navigate to cart and delete
      await homePage.clickCart();
      const initialCount = await cartPage.getCartItemCount();
      
      if(initialCount > 0) {
         await cartPage.deleteCartItem(0);
         const finalCount = await cartPage.getCartItemCount();
         expect(finalCount).toBeLessThan(initialCount);
      }
   });

   test("Complete purchase flow", async ({page}) => {
      // Add product
      await homePage.selectCategory("Laptops");
      const productNames = await homePage.getAllProductNames();
      if(productNames.length > 0) {
         await homePage.addProductToCart(productNames[0]);
      }

      // Go to cart
      await homePage.clickCart();

      // Place order
      await cartPage.clickPlaceOrder();

      // Fill checkout form
      await checkoutPage.purchase(
         "John",
         "USA",
         "New York",
         "1111111111111111",
         "05",
         "2025"
      );

      // Wait and verify confirmation
      await page.waitForTimeout(2000);
      expect(await checkoutPage.isConfirmationModalVisible()).toBeTruthy();
      const orderDetails = await checkoutPage.getOrderDetails();
      console.log("Order confirmed:", orderDetails);
   });

});
