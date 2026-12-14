export class Shop
{
    constructor(page){
        this.page = page;
        this.shopp = page.getByRole("navigation").getByRole("link", { name: "Shop", exact: true });
        this.addtocart1 =  page.getByText("Onion");
        this.quantity = page.getByRole("spinbutton");
        this.addToCartButton = page.getByText("Add to cart", { exact: true });
        // this.wishlistButton = page.getByLabel("Add To Wishlist").filter({ visible: true }).first();
        
        
        

    }

    async navigateToShop(){
        const preloader = this.page.locator("#preloader-active");
        await preloader.waitFor({ state: "hidden", timeout: 60000 });
        if (!/\/products(?:[/?#]|$)/.test(this.page.url())) {
            await this.shopp.click();
            await this.page.waitForURL(/\/products(?:[/?#]|$)/, { timeout: 60000 });
        }
        await preloader.waitFor({ state: "hidden", timeout: 60000 });
    };
    async additem(){
        await this.navigateToShop();
        await this.addtocart1.click();
        await this.quantity.fill("5");
        await this.addToCartButton.click();

    };
    // async addToWishlist(){
    //     await this.navigateToShop();
    //     await this.wishlistButton.click();
    //     await this.page.waitForTimeout(1000);
    // };
    // async removeitems(){
    //     await this.removeitem.click();

    // }
};
