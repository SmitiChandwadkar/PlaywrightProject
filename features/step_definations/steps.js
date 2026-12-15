
const { When, Then, Given, setDefaultTimeout } = require('@cucumber/cucumber');
const { POmanager } = require('../../Pageobjects/POmanager');
const { expect } = require('@playwright/test');


setDefaultTimeout(30 * 1000);

// LOGIN STEP
Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    
    /*this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();

    this.pomanagerobj = new POmanager(this.page);
   */
    
    const loginObj = this.pomanagerobj.getLoginPage();

    await loginObj.goTo();

    await loginObj.validlogin(username, password);
});

// ADD PRODUCT TO CART
When('Add {string} to cart', async function (productName) {

    this.dashboardobj = this.pomanagerobj.gotoDashboard();

    await this.dashboardobj.searchProduct(productName);

    await this.dashboardobj.navigateToCart();
});

// VERIFY PRODUCT IN CART
Then('Verify {string} is displayed in the Cart', async function (productName) {

    const cartobj = this.pomanagerobj.addtocart();

    await cartobj.verifyproductdisplay(productName);

    await cartobj.Checkout();
});

// PLACE ORDER
When('Enter valid details and Place the order', async function () {

    const orderobj = this.pomanagerobj.getorderhistorypage();

    await orderobj.Orderhistory("ind", "India");

    this.orderid = await orderobj.submitandgetorderid();

    console.log("Order ID:", this.orderid);
});

// VERIFY ORDER IN ORDER HISTORY
Then('Verify order in present in the orderhistory', async function () {

    await this.dashboardobj.navigatetoorder();

    const reviewobj = this.pomanagerobj.getorderreviewpage();

    await reviewobj.searchorderandselect(this.orderid);

    expect(this.orderid.includes(await reviewobj.getorderid())).toBeTruthy();
});



