const {test,expect,request} = require('@playwright/test');
const {customtest} = require("../utils/Fixtures.js");



customtest("Fixtures demo " ,async({authenticatedPage,createorder})=>
{
 await authenticatedPage.goto("https://rahulshettyacademy.com/client");
 await authenticatedPage.locator("button[routerlink*='myorders']").click();
 await authenticatedPage.locator("tbody").waitFor();
 await expect(authenticatedPage.getByText(createorder)).toBeVisible();


})