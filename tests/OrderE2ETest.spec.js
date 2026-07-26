import {test, expect} from "@playwright/test"
import AddtoCartPage from "../pages/AddtoCartPage";
import SubmitOrderPage from "../pages/SubmitOrderPage";
const LoginPage = require('../pages/LoginPage')
const CartCheckoutPage = require("../pages/CartCheckoutPage")

test("E-Commerce-Shopping - Place Order @Regression", async({page})=> {

    //launch URL
    await page.goto("https://www.saucedemo.com/");

    //Enter UserName and Password
    const ln = new LoginPage(page);
    await ln.EnterloginDetails("standard_user","secret_sauce");

    //Add product to basket/cart
    const ad = new AddtoCartPage(page);
    await ad.addtocart();

    //Cart and checkout
    const checkout = new CartCheckoutPage(page);
    await checkout.checkout("abc",'xyz','352452');

    //Complete
    const submitorder = new SubmitOrderPage(page)
    await submitorder.ordersubmit();    
    
})
