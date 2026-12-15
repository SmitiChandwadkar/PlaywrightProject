
import {Loginpage} from './LoginPage'; //here two dots means outside the folder 
import {cartpage} from  './cartpage';
import {dashboard}  from './dashboard';
import {Orderpl}  from  './Orderpl';
import { Orderfinal }  from './Orderfinal';
import{Page} from '@playwright/test';

export class POmanager
{

    loginObj: Loginpage;
    dashboardobj: dashboard;
    cartobj: cartpage;
    orderobj: Orderpl;
    reviewobj: Orderfinal;
    page : Page;

    constructor(page: any)
    {
         this.page = page;
         this.loginObj = new Loginpage(this.page);  //here we are declaring the class varible with this keyword indicate that this the part of the current class
         this.dashboardobj = new dashboard(this.page); //here this.page cause we are sending the page as as constructor argument 
         this.cartobj = new cartpage(this.page);
         this.orderobj = new Orderpl(this.page);
         this.reviewobj = new Orderfinal(this.page);
    }

getLoginPage()
{
    return this.loginObj;
}

gotoDashboard()
{
    return this.dashboardobj;
}

addtocart()
{
    return this.cartobj;
}

getorderhistorypage()
{
    return this.orderobj;
}

getorderreviewpage()
{
    return this.reviewobj;
}
}
module.exports = {POmanager};