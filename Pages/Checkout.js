import { expect } from '@playwright/test';

export class Checkout
{
    constructor(page){
        this.page = page;
        this.fullname   = page.getByPlaceholder("Full Name");
        this.email    = page.getByPlaceholder("Email");
        this.phone = page.getByPlaceholder("Phone");
        this.state  = page.getByPlaceholder("State");
        this.city  = page.getByPlaceholder("City");
        this.address   = page.getByPlaceholder("Address");
        this.zipcode  = page.getByPlaceholder("Zip code");
        this.addressSelect = page.locator("#address_id");
        this.cashOnDelivery = page.locator('label[for="payment_cod"]');
        this.cashOnDeliveryRadio = page.locator("#payment_cod");
        this.checkoutbutton = page.getByText("Checkout", { exact: true });
       
    }
    async checkoutpage(fullname,email,phone,state,city,address,zipcode){

        await this.addressSelect.selectOption({ label: "Add new address..." });
        await this.fullname.waitFor({ state: "visible", timeout: 60000 });
        await this.fullname.fill(fullname);
        await this.email.fill(email);
        await this.phone.fill(phone);
        await this.state.fill(state);
        await this.city.fill(city);
        await this.address.fill(address);
        await this.zipcode.fill(zipcode);
        await this.page.waitForLoadState("networkidle", { timeout: 60000 });
        await this.cashOnDelivery.click();
        await expect(this.cashOnDeliveryRadio).toBeChecked();
        await this.checkoutbutton.click();
       

    };
};
