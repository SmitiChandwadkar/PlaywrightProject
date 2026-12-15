

const playwright = require('playwright');
const { POmanager } = require('../../Pageobjects/POmanager');
const {After, Before,AfterStep,Status} = require ('@cucumber/cucumber');
const { chromium } = require('playwright');

Before(async function()
{
    this.browser = await chromium.launch({
            headless: false
        });
    
        this.context = await this.browser.newContext();
    
        this.page = await this.context.newPage();
    
        this.pomanagerobj = new POmanager(this.page);
    
});

AfterStep ( async function ({result})
{
    if(result.status === Status.FAILED)
    {
        await this.page.screenshot({ path: 'screenshot3.png'});
    }
});

After(async function()
{
  console.log("I m last to execute this TC");
});


