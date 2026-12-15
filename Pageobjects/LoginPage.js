class Loginpage{

constructor(page)
{
    this.page = page; 
    this.signInbutton =  page.locator("#login"); 
    this.username =  page.locator("#userEmail");
    this.password =  page.locator("#userPassword");
}

async goTo()  //goto is the method for the weburl
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

async validlogin(username,password) 
{
    await this.username.type(username);
    await this.password.type(password);
    await this.signInbutton.click();
    await this.page.waitForLoadState('networkidle'); 
}
}
module.exports = {Loginpage};