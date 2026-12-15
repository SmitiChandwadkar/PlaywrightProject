const {test,expect} = require ('@playwright/test');


test.only('First TestCase', async ({page })=> 
{

await page.goto("https://rahulshettyacademy.com/client");
await page.locator('#userEmail').fill("meenaroy@gmail.com");
await page.locator('#userPassword').fill("Test@123");
await page.locator('[value="Login"]').click();
await page.waitForLoadState("networkidle");
const title = await page.locator(".card-body b").allTextContents();
console.log(title);

});
