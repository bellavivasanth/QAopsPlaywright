const { test, expect } = require('@playwright/test')

//test.describe.configure({mode:'parallel'});
test.describe.configure({mode:'serial'});
test("@Web Popup validations", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com/");
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //await page.pause();
    //dialog/alert popup
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    //mousehover
    await page.locator("#mousehover").hover();
    //frames
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
});
//capture screenshot complete schreenshot
test("Screenshot and visual comaparission", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    //partial screenshot/locator level screenshot
    await page.locator("#displayed-text").screenshot({ path: 'partialScreenshot.png' });
    await page.locator("#hide-textbox").click();
    await page.screenshot({ path: 'screenshot.png' });
    await expect(page.locator("#displayed-text")).toBeHidden();
});
//visual testing
//Screenshot -store ->screenshot ->
test("Visual Testing", async ({ page }) => {
    await page.goto("https://www.flightaware.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});
