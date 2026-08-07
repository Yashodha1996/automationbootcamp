const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { LoginPage } = require('../../pages/user/LoginPage');
const users = require('../../data/users.json');
const { SELECTORS } = require('../../common/constants');

test.describe('Authentication', () => {
    let homePage;
    let loginPage;
    const userData = users.invalid;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);
        await homePage.open();
    });

    test('TC-14 Login modal shows email and password fields', async ({ page }) => {
    
        await loginPage.openLoginModal();
        await loginPage.expectLoginFormVisible();

    });

    test('TC-15 Invalid credentials do not log user in', async ({ page }) => {

        await loginPage.submitCredentials(userData.email, userData.password);
        await loginPage.expectInvalidLoginFails();
    });

    test('TC-16 Logout returns user to guest state', async ({ page }) => {

        await loginPage.login(users.valid.email, users.valid.password);
        await loginPage.logout();

        await expect(page.locator(SELECTORS.loginTrigger)).toBeVisible();
        await expect(page.locator(SELECTORS.accountTrigger)).not.toBeVisible();
    });
});