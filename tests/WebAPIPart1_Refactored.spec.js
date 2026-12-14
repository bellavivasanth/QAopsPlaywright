const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/fixtures.js');
const loginPayLoad = { userEmail: "vasanthakumar@gmail.com", userPassword: "Asalipura@1" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
let token;
let orderId;

customtest('Place the Order', async ({ page, createOrder }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, createOrder.token);

    await page.goto("https://rahulshettyacademy.com/client/");


    //order history
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    await page.locator("tbody tr").filter({ hasText: createOrder.orderId })
        .getByRole("button", { name: "view" }).click();
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();



});



