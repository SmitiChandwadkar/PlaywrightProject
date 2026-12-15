const {test,expect,request} = require('@playwright/test');
const base = require('@playwright/test');

const loginpayload = {userEmail: "meenaroy@gmail.com", userPassword: "Test@123"};
const OrderPayload = {orders:[{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.test.extend(
{

    authenticatedPage: async({browser}, use )=>
    {
       const context = await browser.newContext();
       const page = await context.newPage();
       await page.goto("https://rahulshettyacademy.com/client");
       await page.locator('#userEmail').fill("meenaroy@gmail.com");
       await page.locator('#userPassword').fill("Test@123");
       await page.locator('[value="Login"]').click();
       await page.waitForLoadState("networkidle");
       await use(page);
    },

    createorder: async({}, use)=>
    {
       const apiContext = await request.newContext();
          const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
           {
                  data : loginpayload 
           })
          // expect(loginResponse.ok()).toBeTruthy();
           const loginResponsejson = await loginResponse.json();
           const token = loginResponsejson.token;     
           console.log(token);
       
       
           const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
           {
               data : OrderPayload,
               headers: 
               {
                   'Authorization' : token,
                   'content-type': 'application/json'
               },
       
            })
              const orderresponsejson = await orderResponse.json();
              console.log(orderResponse);
             const orderid = orderresponsejson.orders[0];
              await use(orderid);
       },  
       
      

})