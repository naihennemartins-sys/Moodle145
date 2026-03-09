const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const AUTH_FILE = path.resolve(__dirname, '../../.auth/admin.json');
const BASE_URL = 'https://sandbox.moodledemo.net';

module.exports = async function globalSetup() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ baseURL: BASE_URL });
  const page = await context.newPage();

  await page.goto('/login');
  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('sandbox24');
  await page.locator('#loginbtn').click();
  await page.goto('/my');
  await page.locator('.usermenu').waitFor({ state: 'visible' });

  fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
  await context.storageState({ path: AUTH_FILE });
  await browser.close();
};
