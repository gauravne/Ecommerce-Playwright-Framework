import {expect} from "@playwright/test"

class CartCheckoutPage{

    constructor(page)
    {
        this.page=page;
        this.chkoutfname = page.getByPlaceholder("First Name");
        this.chkoutlname = page.getByPlaceholder("Last Name");
        this.chkoutzcode = page.getByPlaceholder("Zip/Postal Code")
        this.chkoutcbtn = page.locator("#continue");
        this.chkoutfbtn = page.locator("#finish");
        this.productname = page.getByText("Sauce Labs Backpack");
        this.cbtn = page.locator("#checkout");
    }

    async checkout(firstname,lastname,postcode){

    //Cart
    await expect(this.productname).toHaveText("Sauce Labs Backpack");
    await this.cbtn.click();

    //Checkout
    await this.chkoutfname.fill(firstname);
    await this.chkoutlname.fill(lastname);
    await this.chkoutzcode.fill(postcode);
    await this.chkoutcbtn.click();
    await this.chkoutfbtn.click();

    }

}
module.exports=CartCheckoutPage;