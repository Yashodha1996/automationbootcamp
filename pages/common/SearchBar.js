//const SELECTORS = require('../../common/constants')
const { expect } = require('@playwright/test'); // add this
const { SELECTORS } = require('../../common/constants')

class SearchBar {

    constructor(page){
        this.page = page;
        this.searchInput = page.locator(SELECTORS.searchInput);
        this.searchSuggestList = page.locator(SELECTORS.suggestList);
        this.priceMin = page.locator(SELECTORS.priceMin);
        this.priceMax = page.locator(SELECTORS.priceMax);
        this.priceApply = page.locator(SELECTORS.priceApply);
        this.productList = page.locator(SELECTORS.productList);
        this.noResults = page.locator(SELECTORS.noResults);
        this.firstProduct = page.locator(SELECTORS.productItem).first();

    }

    async search(keyword){
        await this.searchInput.fill(keyword);
        await this.searchInput.press('Enter');
        await this.page.waitForLoadState('load');
    }

    async searchSuggest(keyword){
        await this.searchInput.click();
        await this.searchInput.fill(keyword);
        await this.searchSuggestList.first().waitFor({ state: 'visible', timeout: 10000 });
    }

    async filterByPrice(min, max) {
        await this.priceMin.fill(String(min));
        await this.priceMax.fill(String(max));
        await this.priceApply.click();
        await this.page.waitForLoadState('load');
    }

    async expectVisible(products) {
        await expect(this.page.locator('body')).toContainText(products.search_key, { ignoreCase: true });
        await expect(this.priceMin).toHaveValue(products.min_price);
        await expect(this.priceMax).toHaveValue(products.max_price);
    }

    async filterByBrand(brand) {
        const brandCheckbox = this.page.locator(`input[businesstype="brand"][businessvalue="${brand.toLowerCase()}"]`);
        await brandCheckbox.click({ force: true });
        await this.page.waitForLoadState('load');
    }

    async expectBrandFilterApplied(brand) {
        await expect(this.page.locator('body')).toContainText(brand, { ignoreCase: true });
    }

    async expectProductListVisible() {
        await expect(this.productList).toBeVisible();
        const count = await this.productList.locator('div').count();
        expect(count).toBeGreaterThan(0);
    }

    async expectNoResults(keyword) {
        await expect(this.page.locator('body')).toContainText(`0 items found for "${keyword}"`, { ignoreCase: true });
        await expect(this.noResults).toBeVisible();
    }

    async expectSuggestionContainKeyword(keyword) {
        const firstSuggestion = this.searchSuggestList.first();
        await expect(firstSuggestion).toBeVisible();
        await expect(firstSuggestion).toContainText(keyword, { ignoreCase: true });
    }

    async clickFirstProduct() {
        await expect(this.firstProduct).toBeVisible();
        await this.firstProduct.click();
        await this.page.waitForLoadState('load');
    }
}

module.exports = {SearchBar}