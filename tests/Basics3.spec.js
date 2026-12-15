const {test,expect} = require('@playwright/test');

test("TestCase1", async({page})=>
{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
/*await page.goto("https://www.google.com/");
await page.goBack("https://rahulshettyacademy.com/AutomationPractice/");
await page.goForward("https://www.google.com/");*/

await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();
page.on('dialog',dialog => dialog .accept());
await page.locator("#confirmbtn").click();
await page.locator("#mousehover").hover();
const framesPage = page.frameLocator("#courses-iframe");
await expect(page.locator('iframe[name="iframe-name"]').contentFrame().locator('#carousel-example-generic')).toContainText('An Academy to Learn Earn & Shine in your QA Career');
await framesPage.locator("li a[href*='lifetime-access']:visible").click();
const testcheck = await framesPage.locator(".text h2").textContent();
console.log(testcheck.split(" "));



}





)