import {test, expect} from "@playwright/test"
const LoginPage = require('../pages/LoginPage')

test("E-Commerce-Shopping -- Login @Sanity", async({page})=> {

    //launch URL
    await page.goto("https://www.saucedemo.com/");

    //Enter UserName and Password
    const ln = new LoginPage(page);
    await ln.EnterloginDetails("standard_user","secret_sauce");

})
