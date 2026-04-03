const {test,expect}=require('@playwright/test');
const testData= require('../utils/testData.json/testData');
const { LoginPage } = require('../Pages/LoginPage');
const { BasePage } = require('../Pages/BasePage');
const { ProductPage } = require('../Pages/ProductPage');
const { CartPage } = require('../Pages/CartPage');
const { CheckoutPage } = require('../Pages/CheckoutPage');

test('SauceDemo Checkout Test', async ({ page }) => {
    const base = new BasePage(page);
    const login = new LoginPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await base.navigateTo('https://www.saucedemo.com/');
    await login.login(testData.validUser, testData.validPassword);
    await product.addToCart();
    await product.goToCart();
    await cart.proceedToCheckout();
    await checkout.fillCheckoutInformation('John', 'Doe', '12345');
    await checkout.clickContinue();
    await checkout.clickFinish();
    await checkout.getSuccessMessage();
    

    const successMessage = await checkout.getSuccessMessage();
    await expect(successMessage).toContain('Thank you for your order!');
});


  //npx playwright test CheckoutTest.spec.js --project=chromium --headed  