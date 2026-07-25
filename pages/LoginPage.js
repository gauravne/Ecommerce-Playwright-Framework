class LoginPage{

    constructor(page)
    {
        this.page=page;
        this.username_text = page.locator("#user-name");
        this.password_text = page.locator("#password");
        this.login_btn =  page.locator("#login-button");
    }


   async EnterloginDetails(username, password)
    {
        await this.username_text.fill(username);
        await this.password_text.fill(password);
        await this.login_btn.click();
    }

}
module.exports = LoginPage;