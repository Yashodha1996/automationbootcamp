const { expect } = require('@playwright/test');
const { SELECTORS } = require('../../common/constants');

class ProductPage {
    constructor(page) {
        this.page = page;
        this.addToCartBtn = page.locator(SELECTORS.addToCartBtn);
        this.buyNowBtn = page.locator(SELECTORS.buyNowBtn);
    }

    async expectAddToCartVisible() {
        await expect(this.addToCartBtn).toBeVisible();
    }

    async expectBuyNowVisible() {
        await expect(this.buyNowBtn).toBeVisible();
    }
}

module.exports = { ProductPage };