export class Wishlist
{
    constructor(page){
        this.page = page;
        this.wishlist = page.locator('a[href="/wishlist"], a[href$="/wishlist"]').first();
        this.wishlistButton = page.getByLabel("Add To Wishlist").first();
        this.addtocart3 = page.locator("tbody tr").first().getByRole("link", { name: /Add to cart/ });

    }
      async addToWishlist(){
        await this.wishlistButton.waitFor({ state: "visible", timeout: 60000 });
        await this.wishlistButton.click();
        await this.wishlist.waitFor({ state: "visible", timeout: 60000 });
        await this.wishlist.click();
        await this.page.waitForURL(/\/wishlist(?:[/?#]|$)/, { timeout: 60000 });
    };
};
