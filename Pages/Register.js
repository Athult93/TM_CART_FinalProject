export class Register{

    constructor(page){
        this.page = page;
        this.account = page.getByText("Account", { exact: true });
        this.registerLink = page.getByText("Register", { exact: true });
        this.yourname = page.getByPlaceholder("Your name");
        this.youremailaddress = page.locator("#txt-email");
        this.password = page.getByPlaceholder("Your password");
        this.confirmpassword = page.getByPlaceholder("Password confirmation");
        this.checkbox =  page.locator(".custome-checkbox");
        this.registerbutton = page.getByRole("button", { name: "Register" });
    }
    async gotoRegisterPage(){
        await this.page.goto("https://ecom.gotechmasters.com/",{
            waitUntil: "domcontentloaded",
            timeout: 60000
        });
        await this.account.waitFor({ state: "visible", timeout: 60000 });
    }
    async RegisterToPage(yourname,youremailaddress,password,confirmpassword){
        await this.account.hover();
        await this.registerLink.click();
        await this.yourname.waitFor({ state: "visible", timeout: 60000 });
        await this.yourname.fill(yourname)
        await this.youremailaddress.fill(youremailaddress);
        await this.password.fill(password)
        await this.confirmpassword.fill(confirmpassword);
        await this.checkbox.click();
        await this.registerbutton.click();
    };
};