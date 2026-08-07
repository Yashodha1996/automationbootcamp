const { test, expect } = require('@playwright/test');
const {HomePage} = require('../../pages/home/HomePage');
const { SearchBar } = require('../../pages/common/SearchBar');
const products = require('../../data/products.json');


test.describe('HomePage', ()=>{
    let homePage;
    let searchBar;
    const phone = products.phones;


    test.beforeEach(async({page}) =>{
        homePage = new HomePage(page);
        searchBar = new SearchBar(page);
        await homePage.open();
    });

    test(' TC-10 Homepage loads with correct title and URL' , async ({page}) =>{
        
        await homePage.expectHomeLoaded();
        
    });

    test('TC-11  Key header elements visible (search, login, cart, language)' , async ({page}) =>{
       
        await homePage.expectHeaderElements();
       
    });
    
    test('TC-12 Guest cart badge is empty or zero' , async ({page}) =>{
       
        await homePage.expectGuestCartBadge();
       
    });

    test('TC-13 Logo navigates back to homepage from catalog', async ({ page }) => {
        await searchBar.search(phone.search_key);
        await searchBar.clickFirstProduct();
        await homePage.clickLogo();
        await homePage.expectHomeLoaded();
    });

});