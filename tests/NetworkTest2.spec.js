const{test,expect} = require('@playwright/test');

test("NetworkTest2" ,async({page})=>
{
await page.goto("https://rahulshettyacademy.com/client");
await page.locator('#userEmail').fill("meenaroy@gmail.com");
await page.locator('#userPassword').fill("Test@123");
await page.locator('[value="Login"]').click();
await page.waitForLoadState("networkidle");
await page.locator(".card-body b").first().waitFor();
await page.locator("button[routerlink*='myorders']").click();

await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
 route=> route.continue({url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b183031f1e24e33a3ebeb816" }) );

 await page.locator("button:has-text('View')").first().click();
 await expect(page.getByText("You are not authorize to view this order")).toBeVisible();


}
)