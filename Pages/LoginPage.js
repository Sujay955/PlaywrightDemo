class LoginPage{
    constructor(page)
    {
        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }

    async login(validUsername, validPassword)
    {
        await this.username.fill(validUsername);
        await this.password.fill(validPassword);
        await this.loginButton.click();
    }

  /*  async loginWithInvalidCredentials(invalidUsername, invalidPassword)
    {
       await this.username.fill(invalidUsername);
        await this.password.fill(invalidPassword);
        await this.loginButton.click();
    } */
}

module.exports = {LoginPage};