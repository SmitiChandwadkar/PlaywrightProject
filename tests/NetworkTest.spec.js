const {test,expect} = require ('@playwright/test');
const {customtest} = require('../utils/Fixtures');
const fakePayload = {data:[],message:"No Orders"};

customtest("NetworkTest" ,async ({authenticatedPage}) =>
{

await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*" ,
async route => 
{
    const response = await route.fetch();
    await route.fulfill({response,json: fakePayload});
}
);
await authenticatedPage.locator("button[routerlink*='myorders']").click();
await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
expect(await authenticatedPage.locator(".mt-4").textContent());
//console.log(await authenticatedPage.locator(".mt-4").textContent());

});