import { test, expect } from '@playwright/test';
import {POManager} from '../pages/POManager';

test.only("fullautomation with POManager",async({page}) =>{
    const manager = new POManager(page);
    await manager.RegisterPOM().gotoRegisterPage();
    await manager.RegisterPOM().RegisterToPage(
        "sibilathomas",
        "sibilathomas13@gmail.com",
        "sibila@12345",
        "sibila@12345"
    );
    await page.waitForTimeout(3000);
    await expect(page).not.toHaveURL(/\/register$/);
});