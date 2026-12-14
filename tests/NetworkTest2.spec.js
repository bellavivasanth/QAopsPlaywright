const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/fixtures');

test('Security test request intercept', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("vasanthakumar@gmail.com");
    await page.locator("#userPassword").fill("Asalipura@1");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    page.locator(".card-body b").first().waitFor();

    await page.locator("button[routerlink*='myorders']").click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f675465b6" }));

    await page.locator("button:has-Text('View')").first().click();
    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();

});