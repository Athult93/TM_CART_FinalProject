import { test, expect } from '@playwright/test';
import {POManager} from '../pages/POManager';

test("fullautomation with POManager",async({page}) =>{
    test.setTimeout(120000);
    const manager = new POManager(page);
    await manager.loginPOM().gotoLoginPage();
    await manager.loginPOM().loginToPage("sibilathomas13@gmail.com","sibila@12345");
    await manager.shopPOM().navigateToShop();
    await expect(page).toHaveURL(/\/products/);
    await manager.shopPOM().additem();
    await manager.cartPOM().cartpage();
    await expect(page.locator(".remove-cart-button")).toHaveCount(0);
    await manager.WishlistPOM().addToWishlist();
    await manager.cartPOM().cartpage1();
    await manager.checkoutPOM().checkoutpage("sibilathomas","sibilathomas@gmail.com","6238942022","Kerala","Thiruvananthapuram","123 Main Street","12345");

});