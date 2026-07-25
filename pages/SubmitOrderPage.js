const { expect } = require("@playwright/test");

class SubmitOrderPage{

    constructor(page)
    {
        this.page = this.page;
        this.ordersubmittext = page.getByText("Thank you for your order!");
    }
    
    async ordersubmit()
    {
        await expect(this.ordersubmittext).toHaveText("Thank you for your order!");

    }
}
module.exports=SubmitOrderPage;