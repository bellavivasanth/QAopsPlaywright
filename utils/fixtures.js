const base = require('@playwright/test');
const { request } = require('@playwright/test');
const loginPayLoad = { userEmail: "vasanthakumar@gmail.com", userPassword: "Asalipura@1" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
let token;
let orderId;

exports.customtest = base.test.extend({
    authenticatedPage: async ({ page }, use) => {
        await page.goto("https://rahulshettyacademy.com/client/");
        await page.locator("#userEmail").fill("vasanthakumar@gmail.com");
        await page.locator("#userPassword").fill("Asalipura@1");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');

        await use(page);
        //tear down
        //await Context.close();

    },
    createOrder: async ({ }, use) => {
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: loginPayLoad
            })//200, 201
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
        //
        const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayload,
                headers: {
                    'authorization': token,
                    'Content-type': 'application/json'
                },
            })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderId = orderResponseJson.orders[0];
        await use({ token, orderId });
        //await context.dispose();
    },

    testDataForOrder:{
        productName:'ADIDAS ORIGINAL',
        userEmail:'rahulshetty@gmail.com',
        userPassword:'Learning@830$3mk3'
    },
});

