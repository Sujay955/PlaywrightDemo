const{test, expect}= require('@playwright/test');
const testData = require('../utils/testData.json/testData');    
import { LoginPage } from '../Pages/LoginPage';  
import { BasePage } from '../Pages/BasePage'; 

test.describe('Login Tests', () => {
    test(async ({ page }) => {
        const base = new BasePage(page);
        await base.navigateTo('https://www.saucedemo.com/');
    });

    test('Login with valid credentials', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser, testData.validPassword);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

  /*  test('Login with invalid credentials', async ({ page }) => {
        const login = new LoginPage(page);
        await login.loginWithInvalidCredentials(testData.invalidUser, testData.invalidPassword);
        const base = new BasePage(page);
        const errorMessage = await base.getText('.error-message-container');
        expect(errorMessage).toContain('Username and password do not match any user in this service');
    }); */
});
  
