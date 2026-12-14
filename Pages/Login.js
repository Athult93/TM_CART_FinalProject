export class Login{

    constructor(page){
        this.page = page;
        this.account = page.getByText("Account", { exact: true });
    
        this.youremail = page.getByPlaceholder("Username or Email*");
        this.password = page.getByPlaceholder("Your password*");
        this.loginButton = page.getByRole("button",{name :"Login"});

    }
    async gotoLoginPage(){
        await this.page.goto("https://ecom.gotechmasters.com/", {
            waitUntil: "domcontentloaded",
            timeout: 60000
        });
        await this.account.waitFor({ state: "visible", timeout: 60000 });
    }
    async loginToPage(youremail,password){
        await this.account.click();
        await this.page.waitForURL(/\/login(?:[/?#]|$)/, { timeout: 60000 });
        await this.youremail.waitFor({ state: "visible", timeout: 60000 });
        await this.youremail.fill(youremail);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForURL(/\/customer\/overview(?:[/?#]|$)/, { timeout: 60000 });
    };
};
