import {test,expect} from '@playwright/test';
import { POmanager } from '../TSPageobject/POmanager';  
const testdata = JSON.parse(JSON.stringify(require("../utils/placeorder.json"))); 

for (const data of testdata)
{
    test.only(`Client page for ${data.productName}`, async ({ browser }) => {

        const context = await browser.newContext();
        const page = await context.newPage();

         const pomanagerobj = new POmanager(page);
         const loginObj = pomanagerobj.getLoginPage();
         await loginObj.goTo();
         await loginObj.validlogin(data.username,data.password);

         const dashboardobj = pomanagerobj.gotoDashboard();
         await dashboardobj.searchProduct(data.productName);
         await dashboardobj.navigateToCart();

         const cartobj = pomanagerobj.addtocart();
         await cartobj.verifyproductdisplay(data.productName);
         await cartobj.Checkout();

         let orderid:any;
         const orderobj = pomanagerobj.getorderhistorypage();
         await orderobj.Orderhistory( "ind","India");
         orderid = await orderobj.submitandgetorderid();
         console.log(orderid);

         await dashboardobj.navigatetoorder();
         const reviewobj = pomanagerobj.getorderreviewpage();
         await reviewobj.searchorderandselect(orderid);
         expect(orderid.includes(await reviewobj.getorderid())).toBeTruthy();

    })
}

