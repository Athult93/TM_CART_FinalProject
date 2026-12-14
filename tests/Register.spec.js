import { test, expect } from '@playwright/test';
import {POManager} from '../Pages/POManager';

test("fullautomation with POManager",async({page}) =>{
    test.setTimeout(120000);
    const manager = new POManager(page);
    const uniqueId = Date.now();
    await manager.RegisterPOM().gotoRegisterPage();
    await manager.RegisterPOM().RegisterToPage(
        `sibilathomas${uniqueId}`,
        `sibilathomas${uniqueId}@gmail.com`,
        "sibila@123456",
        "sibila@123456"
    );
    await expect(page).not.toHaveURL(/\/register$/, { timeout: 60000 });
});