const {test,expect,request} = require('@playwright/test');
let webcontext;

test.beforeAll( async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client");
await page.locator('#userEmail').fill("meenaroy@gmail.com");
await page.locator('#userPassword').fill("Test@123");
await page.locator('[value="Login"]').click();
await page.waitForLoadState("networkidle");
await context.storageState({path :'state.json'});
webcontext = await browser.newContext({storageState :'state.json'});

})

test.only('First TestCase', async ({})=> 
{
const email = "meenaroy@gmail.com";
const page = await webcontext.newPage();
const products = page.locator(".card-body");
const productName = "ZARA COAT 3";

await page.goto("https://rahulshettyacademy.com/client");
const title = await page.locator(".card-body b").allTextContents();
console.log(title);

const count = await products.count();
for(let i =0; i<count; i++)
{
    if(await products.nth(i).locator("b").textContent() === productName)
    {
        //add to cart 
        await products.nth(i).locator("text = Add To Cart").click();
        break;
    }
}
 await page.locator("[routerlink*= 'cart']").click();
 await page.locator("div li").first().waitFor();
 const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
 expect(bool).toBeTruthy();

 await page.locator("text=Checkout").click();
 await page.locator("[placeholder*= 'Country']").pressSequentially("ind");
 const dropdown = page.locator(".ta-results");
 await dropdown.waitFor();
 const optionscount = await dropdown.locator("button").count();
 for(let i = 0 ;i<optionscount; i++)
 {
    const text = await dropdown.locator("button").nth(i).textContent();
    if(text=== " India")
    {
        await dropdown.locator("button").nth(i).click();
        break;
    }
 }
  await expect (page.locator(".user__name [type='text']").first()).toHaveText(email);
  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  console.log(orderid);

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
