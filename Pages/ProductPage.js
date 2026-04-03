class ProductPage{
    constructor(page){
        this.page = page;
        this.productTitle = page.locator('.inventory_details_name');
        this.productDescription = page.locator('.inventory_details_desc');  
        this.productPrice = page.locator('.inventory_details_price');
        this.productList = page.locator("//div[@class='inventory_list']" );
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async getProductTitle(){
        return await this.productTitle.textContent();
    }

    async getProductDescription(){
        return await this.productDescription.textContent();
    }

    async getProductPrice(){
        return await this.productPrice.textContent();
    }

    async getProductList(){
        return await this.productList.textContent();
    }

    async validateProductDetails()
    {
        const products = await this.productList.$$('.inventory_item');
        console.log(`Total products: ${products.length}`);
        for (const product of products) {
            const title = await product.$('.inventory_item_name').textContent();
            const description = await product.$('.inventory_item_desc').textContent();
            const price = await product.$('.inventory_item_price').textContent();
            console.log(`Title: ${title}, Description: ${description}, Price: ${price}`);
        }
    }
    async addToCart(){
        await this.addToCartButton.click();
    }
    async goToCart(){
        await this.cartIcon.click();
    }
}

module.exports = {ProductPage};