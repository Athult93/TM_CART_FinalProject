import { test, expect } from '@playwright/test';
import {POManager} from '../Pages/POManager';

test("fullautomation with POManager",async({page}) =>{
    test.setTimeout(120000);
    const manager = new POManager(page);
    const uniqueId = Date.now();
    await manager.RegisterPOM().gotoRegisterPage();
    await manager.RegisterPOM().RegisterToPage(
        `athult${uniqueId}`,
        `athult${uniqueId}@gmail.com`,
        "athul@007",
        "athul@007"
    );
    await expect(page).not.toHaveURL(/\/register$/, { timeout: 60000 });
});