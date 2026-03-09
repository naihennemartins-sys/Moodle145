const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const AUTH_FILE = path.resolve(__dirname, '../../.auth/admin.json');

async function loginAndSaveSession(browser, username, password, baseURL) {
  if (fs.existsSync(AUTH_FILE)) return;

  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();
  await page.goto('/login');
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#loginbtn').click();
  await page.goto('/my');
  await page.locator('.usermenu').waitFor({ state: 'visible' });
  fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
  await context.storageState({ path: AUTH_FILE });
  await context.close();
}

async function createAuthContext(browser, baseURL) {
  return browser.newContext({ baseURL, storageState: AUTH_FILE });
}

module.exports = { loginAndSaveSession, createAuthContext, AUTH_FILE };
