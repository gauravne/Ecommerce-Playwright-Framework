import {expect} from "@playwright/test"

class AddtoCartPage{

    constructor(page)
    {
        this.page=page;
        this.expect_text = page.getByText("Sauce Labs Backpack");
        this.addtocartbtn = page.locator("#add-to-cart-sauce-labs-backpack");
        this.cartbtn = page.locator("//span[@class='shopping_cart_badge']");

    }

    async addtocart()
    {
        await expect(this.expect_text).toHaveText("Sauce Labs Backpack");
        await this.addtocartbtn.click();
        await this.cartbtn.click();

    }
    
}
module.exports = AddtoCartPage;