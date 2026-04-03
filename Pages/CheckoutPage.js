class CheckoutPage{


    constructor(page){
        this.page = page;
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator("//button[@id='finish']"); 
        this.successMessage = page.locator('.complete-header');    
    }

    async fillCheckoutInformation(firstName, lastName, postalCode){
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    async clickContinue(){
        await this.continueButton.click();
    }

    async clickFinish(){
        await this.finishButton.click();
    }

    async getSuccessMessage(){
        return await this.successMessage.textContent();
    }

    
}

module.exports = {CheckoutPage};