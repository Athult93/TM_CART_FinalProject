import { test, expect } from '@playwright/test';
import {POManager} from '../Pages/POManager';

test("fullautomation with POManager",async({page}) =>{
    test.setTimeout(120000);
    const manager = new POManager(page);
    const uniqueId = Date.now();
    const email = `login${uniqueId}@gmail.com`;
    const password = "Login@007";

    await manager.RegisterPOM().gotoRegisterPage();
    await manager.RegisterPOM().RegisterToPage(
        `Login User ${uniqueId}`,
        email,
        password,
        password
    );
    await expect(page).not.toHaveURL(/\/register(?:[/?#]|$)/, { timeout: 60000 });

    await page.context().clearCookies();
    await manager.loginPOM().gotoLoginPage();
    await manager.loginPOM().loginToPage(email, password);
    await manager.shopPOM().navigateToShop();
    await expect(page).toHaveURL(/\/products/);
    await manager.shopPOM().additem();
    await manager.cartPOM().cartpage();
    await expect(page.locator(".remove-cart-button")).toHaveCount(0);
    await manager.WishlistPOM().addToWishlist();
    await manager.cartPOM().cartpage1();
    await manager.checkoutPOM().checkoutpage("AthulT","athult@gmail.com","90909090","Kerala","Thiruvananthapuram","123 Main Street","12345");

});