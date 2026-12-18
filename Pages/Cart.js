export class Cart
{
    constructor(page){
        this.page = page;
        this.carts = page.getByText("Cart", { exact: true }).first();
        this.remove1 = page.locator(".remove-cart-button");
        this.shopp = page.getByRole("navigation").getByRole("link", { name: "Shop", exact: true });
        this.addtocart2 =  page.getByText("Fashions");
        this.checkouts = page.getByRole("button",{name:"checkout"});
       
        
    }

    async cartpage(){
      await this.carts.click();
      await this.remove1.waitFor({ state: "visible", timeout: 60000 });
      await this.remove1.click();
      await this.page.waitForURL(/\/cart/, { timeout: 60000 });
      await this.remove1.waitFor({ state: "detached", timeout: 60000 });
      await this.shopp.click();
      await this.page.waitForURL(/\/products/, { timeout: 60000 });
      await this.addtocart2.click();
      await this.page.locator("h2.title-detail")
        .filter({ hasText: "Fashions" })
        .waitFor({ state: "visible", timeout: 60000 });
      await this.page.locator(".button-add-to-cart").click();
      await this.page.waitForURL(/\/products\/fashions/, { timeout: 60000 });
    };
    async cartpage1(){
      await this.carts.click();
      await this.checkouts.waitFor({ state: "visible", timeout: 60000 });
      await this.checkouts.click();


    }
};

