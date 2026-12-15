const {test,expect} = require ('@playwright/test');


test.only('First TestCase', async ({page })=> 
{
const email = "meenaroy@gmail.com";
const products = page.locator(".card-body");
const productName = "ZARA COAT 3";
await page.goto("https://rahulshettyacademy.com/client");
await page.getByPlaceholder("email@example.com").fill(email);
await page.getByPlaceholder("enter your passsword").fill("Test@123");
await page.getByRole("button",{name:'Login'}).click();
await page.waitForLoadState("networkidle");
const title = await page.locator(".card-body b").allTextContents();
console.log(title);

await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
.getByRole("button",{name:"Add to Cart"}).click();

 await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();
 await page.locator("div li").first().waitFor();
 await expect(page.getByText("ZARA COAT 3")).toBeVisible();

 await page.getByRole("button",{name:'Checkout'}).click();
  

 await page.getByPlaceholder("Select Country").pressSequentially("ind");
 await page.getByRole("button",{name:'India'}).nth(1).click();
 await page.getByText("Place Order").click();

  await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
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

