const {test,expect} = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const {SearchBar} = require('../../pages/common/SearchBar');
const products = require('../../data/products.json');


test.describe('Search Test',()=>{

    let homePage;
    let searchBar;
    let phone  = products.phones;
    let headphones = products.headphones;
    let laptop = products.laptops;
    let watches = products.watches;

    let suggest  = products.suggest;
    let invalid = products.invalid;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        searchBar = new SearchBar(page);
        await homePage.open();

    })

  
    test('TC-03: Verify product search accuracy for specific keywords', async ({page}) => {
        
        await searchBar.search(phone.search_key);
        await expect(page.locator('body')).toContainText(`items found for "${phone.search_key}"`,{ignoreCase:true});
    });


    test('TC-04: Verify search auto-suggestion relevance and visibility', async () => {
        
        await searchBar.searchSuggest(suggest.search_key);
        await expect(searchBar.searchSuggestList.first()).toBeVisible();
 
    });

    test('TC-05: Price range filter (Min/Max)', async ({ page }) => {
        
        await searchBar.search(watches.search_key);
        await searchBar.filterByPrice(watches.min_price, watches.max_price);
        await searchBar.expectVisible(watches);
    });

    test('TC-06: Brand filter on search results', async ({ page }) => {
        await searchBar.search(headphones.search_key);
        await searchBar.filterByBrand(headphones.brand);
        await searchBar.expectBrandFilterApplied(headphones.brand);
    });
    
    test('TC-18: Search URL contains query parameter', async ({ page }) => {
        //const phone = products.phones;
        await searchBar.search(phone.search_key);
        const encodedKey = encodeURIComponent(phone.search_key); // samsung%20galaxy
        await expect(page).toHaveURL(new RegExp(`[?&]q=${encodedKey}`));
    });

    test('TC-19: Search results display product listing items', async ({ page }) => {
        await searchBar.search(phone.search_key);
        await searchBar.expectProductListVisible();
    });
    
    test('TC-20: Invalid search shows zero results', async ({ page }) => {
        
        await searchBar.search(invalid.search_key);
        await searchBar.expectNoResults(invalid.search_key);
    });

    test('TC-21: Suggestion list includes typed keyword ', async ({page}) => {
        await searchBar.searchSuggest(suggest.search_key);
        await searchBar.expectSuggestionContainKeyword(suggest.search_key);
    });

    test('TC-22: Run consecutive searches with different keywords', async ({ page }) => {
        // first search
            await searchBar.search(phone.search_key);
            await expect(page.locator('body')).toContainText(
                `items found for "${phone.search_key}"`, { ignoreCase: true }
        );

        // second search
            await searchBar.search(laptop.search_key);
            await expect(page.locator('body')).toContainText(
                `items found for "${laptop.search_key}"`, { ignoreCase: true }
        );

        // third search
            await searchBar.search(watches.search_key);
            await expect(page.locator('body')).toContainText(
                `items found for "${watches.search_key}"`, { ignoreCase: true }
        );
    });
});