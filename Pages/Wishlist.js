export class Wishlist
{
    constructor(page){
        this.page = page;
        // this.wishlist = page.locator('a[href="/wishlist"], a[href$="wishlist"]').first();
         this.addwishlist = page.locator('a[href="/wishlist"], a[href$="wishlist"]').first(); 
        
        this.addtocart3 = page.locator("tbody tr").first().getByRole("link", { name: /Add to cart/ });

    }
    // async wishlistpage(){
    //     await this.wishlist.click();
    //     await this.page.waitForURL(/\/wishlist/, { timeout: 60000 });
    //     // await this.addtocart3.click();
    //    
    // };
      async addToWishlist(){
        // await this.navigateToShop();
         
        await this.addwishlist.click();
        await this.addtocart3.click();
        // await this.page.waitForTimeout(1000);
    };
};
