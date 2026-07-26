import {test, expect} from "@playwright/test"
import AddtoCartPage from "../pages/AddtoCartPage";
const LoginPage = require('../pages/LoginPage')


test("E-Commerce-Shopping - Add to Cart @Regression", async({page})=> {

    //launch URL
    await page.goto("https://www.saucedemo.com/");

    //Enter UserName and Password
    const ln = new LoginPage(page);
    await ln.EnterloginDetails("standard_user","secret_sauce");

    //Add product to basket/cart
    const ad = new AddtoCartPage(page);
    await ad.addtocart();
    
})
