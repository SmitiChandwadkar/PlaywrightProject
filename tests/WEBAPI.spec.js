const {test,expect,request} = require('@playwright/test');

const loginpayload = {userEmail: "meenaroy@gmail.com", userPassword: "Test@123"};
const OrderPayload = {orders:[{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderid;

test.beforeAll ( async() =>
{
   const apiContext = await request.newContext();
   const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
           data : loginpayload 
    })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponsejson = await loginResponse.json();
    token = loginResponsejson.token;     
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
       orderid = orderresponsejson.orders[0];
});  

test.only('First TestCase', async ({page })=> 
{
  await page.addInitScript(value => {
  window.localStorage.setItem('token' ,value);
  }, token );


await page.goto("https://rahulshettyacademy.com/client");

 await page.locator("button[routerlink*='myorders']").click();
 await page.locator("tbody").waitFor();
 const rows = await page.locator("tbody tr");

 for(let i = 0; i< await rows.count(); i++)
 {
    const rowOrderid = await rows.nth(i).locator("th").textContent();
    if(orderid.includes(rowOrderid))
    {
        await rows.nth(i).locator("button").first().click();
        break;
    }
 }
   const orderiddetails = await page.locator(".col-text").textContent();
   expect(orderid.includes(orderiddetails)).toBeTruthy();


});


