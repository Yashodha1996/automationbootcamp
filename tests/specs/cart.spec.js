const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { LoginPage } = require('../../pages/user/LoginPage');
const { CartPage } = require('../../pages/user/CartPage');
const { SearchBar } = require('../../pages/common/SearchBar');
const products = require('../../data/products.json');
const users = require('../../data/users.json');
const { TIMEOUTS } = require('../../common/constants');

test.describe('Cart Tests', () => {
    test.describe.configure({ mode: 'serial' });

    let homePage;
    let loginPage;
    let cartPage;
    let searchBar;
    const bottle = products.bottles;
    const laptop = products.laptops;
    

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);
        cartPage = new CartPage(page);
        searchBar = new SearchBar(page);
        await homePage.open();
        await loginPage.login(users.valid.email, users.valid.password);
        await homePage.open();
    });
    test('TC-07 Add to cart and badge update', async ({ page }) => {
        await searchBar.search(bottle.search_key);
        await searchBar.clickFirstProduct();
        await cartPage.clickAddToCart();
        await cartPage.closeCartModal();
        await cartPage.expectCartBadgeUpdated();
    });

    test('TC-08 Cart persistence after reload', async ({ page }) => {
        await searchBar.search(bottle.search_key);
        await searchBar.clickFirstProduct();
        await cartPage.clickAddToCart();
        await cartPage.closeCartModal();
        await cartPage.expectCartBadgeUpdated();
        await homePage.open();
        await cartPage.expectCartPersistsAfterReload();
    });

    test('TC-09 Remove item and badge update', async ({ page }) => {
        await searchBar.search(bottle.search_key);
        await searchBar.clickFirstProduct();
        await cartPage.clickAddToCart();
        await cartPage.closeCartModal();
        const countBefore = await cartPage.getCartBadgeCount();
        await cartPage.goToCartPage();
        await cartPage.removeFirstItem();
        await cartPage.expectBadgeDecreasedAfterRemove(countBefore);
    });

    test('TC-26 Cart badge increases after adding another product', async ({ page }) => {
        await searchBar.search(bottle.search_key);
        await searchBar.clickFirstProduct();
        await cartPage.clickAddToCart();
        await cartPage.closeCartModal();
        const countAfterFirst = await cartPage.getCartBadgeCount();
        await homePage.open();
        await searchBar.search(laptop.search_key);
        await searchBar.clickFirstProduct();
        await cartPage.clickAddToCart();
        await cartPage.closeCartModal();
        await expect.poll(
            async () => await cartPage.getCartBadgeCount(),
            { timeout: TIMEOUTS.default }
        ).toBeGreaterThan(countAfterFirst);
    });
});