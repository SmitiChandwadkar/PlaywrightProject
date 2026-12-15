const {test,expect} = require ('@playwright/test');


test('First TestCase', async ({browser,page })=> 
{

//const context = await browser.newContext();
//const page = await context.newPage();
const username = page.locator('#username');
const signin = page.locator('#signInBtn')
const cardtitle = page.locator('.card-body a');
const dropdown = page.locator("select.form-control");
const documentlink = page.locator("[href*='documents-request']");

await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 
await console.log(await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await username.fill("rahulshettyacademy");
await page.locator("[type='password']").fill("Learning@830$3mK2");
await signin.click();
//console.log(await page.locator("[style*='block']").textContent());
//await expect (page.locator("[style*='block']")).toContainText('Incorrect');



await dropdown.selectOption("consult");
await page.locator('.radiotextsty').last().click();
await page.locator('#okayBtn').click();
await expect( page.locator('.radiotextsty').last()).toBeChecked();

await page.locator('#terms').click();
await expect(page.locator('#terms')).toBeChecked();
await page.locator('#terms').uncheck();
expect(await page.locator('#terms').isChecked()).toBeFalsy();

await expect(documentlink).toHaveAttribute("class","blinkingText");


console.log(await cardtitle.first().textContent());
console.log(await cardtitle.nth(1).textContent());
const alltitle = await cardtitle.allTextContents();
console.log(alltitle);

});

test.only('Second TestCase', async ({browser})=> 
{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');
    const documentlink = page.locator("[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 

    const [newpage]  = await Promise.all([

       context.waitForEvent('page'),
       documentlink.click(), 
         ])

      const text = await newpage.locator(".red").textContent();
      const arrayText = text.split("@");
      const domain = arrayText[1].split(" ")[0]
      console.log(domain);
      page.locator("#username").fill(domain);
      await page.pause();
      console.log(await page.locator("#username").inputValue());


}
)