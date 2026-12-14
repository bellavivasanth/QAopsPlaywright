const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataForOrder: {
            username: "vasanthakumar@gmail.com",
            password: "Asalipura@1",
            productName: "ZARA COAT 3"
        }
    }
)
