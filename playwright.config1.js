// @ts-check
import { devices } from '@playwright/test';

const config = ({
  testDir: './tests',
  retries: 1,
  workers: 3,
  /*Maximum time one test can run for */
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        trace: 'on'
        //...devices['iPhone 11']


      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        ignoreHttpsErrors: true,
        Permissions: ['geolocation'],
        trace: 'on'
        //viewport: { width: 720, height: 720 }
        //...devices['Galaxy S5']


      }
    }


  ]


});
module.exports = config;

