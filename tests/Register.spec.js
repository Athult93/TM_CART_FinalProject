import { test, expect } from '@playwright/test';
import {POManager} from '../Pages/POManager';

test("fullautomation with POManager",async({page}) =>{
    const manager = new POManager(page);
    await manager.RegisterPOM().gotoRegisterPage();
    await manager.RegisterPOM().RegisterToPage(
        "sibilathomass",
        "sibilathomas134@gmail.com",
        "sibila@123456",
        "sibila@123456"
    );
    await page.waitForTimeout(3000);
    await expect(page).not.toHaveURL(/\/register$/);
});