const { test , expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { SearchBar } = require('../../pages/common/SearchBar');
const { ProductPage } = require('../../pages/home/Product.Page');
const products = require('../../data/products.json');


test.describe('Product Page Tests', () => {
    let homePage;
    let searchBar;
    let productPage;
    let phone =  products.phones;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        searchBar = new SearchBar(page);
        productPage = new ProductPage(page);
        await homePage.open();
    });

    test('TC-23: Product page shows Add to Cart button', async ({ page }) => {
        await searchBar.search(phone.search_key);
        await searchBar.clickFirstProduct();
        await productPage.expectAddToCartVisible();
    });

    test('TC-24: Navigating to product updates URL to `/products/`', async ({ page}) => {
        await searchBar.search(phone.search_key);
        await searchBar.clickFirstProduct();
        await expect(page).toHaveURL(/\/products\//);
    });

    test('TC-25: Product page shows BuyNow button', async ({ page }) => {
        await searchBar.search(phone.search_key);
        await searchBar.clickFirstProduct();
        await productPage.expectBuyNowVisible();
    });

});