const { expect } = require('@playwright/test');
const { SELECTORS, TIMEOUTS } = require('../../common/constants');

class CartPage {
    constructor(page) {
        this.page = page;
        this.addToCartBtn = page.locator(SELECTORS.addToCartBtn);
        this.cartBadge = page.locator(SELECTORS.cartBadge);
        this.cartModalClose = page.locator(SELECTORS.dialogClose);
        this.cartIcon = page.locator(SELECTORS.cartButton);
        this.deleteItemBtn = page.locator(SELECTORS.deleteItemBtn);
        this.confirmRemoveBtn = page.getByRole('button', { name: 'REMOVE' });
        this.cartItem = page.locator('div.cart-item-inner');
    }

    async clickAddToCart() {
        await this.addToCartBtn.first().click();
    }

    async closeCartModal() {
        await this.cartModalClose.waitFor({ state: 'visible', timeout: TIMEOUTS.default });
        await this.cartModalClose.click();
    }

    async goToCartPage() {
        await this.cartIcon.click();
        await this.page.waitForLoadState('load');
        await expect(this.page).toHaveURL(/cart\.daraz\.lk\/cart/);
    }

    async removeFirstItem() {
        const firstItemDeleteBtn = this.page
            .locator('div.cart-item-inner')
            .first()
            .locator('span.automation-btn-delete');
        
        await firstItemDeleteBtn.waitFor({ state: 'visible', timeout: TIMEOUTS.default });
        await firstItemDeleteBtn.click();
        
        await this.confirmRemoveBtn.waitFor({ state: 'visible', timeout: TIMEOUTS.default });
        await this.confirmRemoveBtn.click();
        await this.page.waitForLoadState('load');
    }

    async expectCartBadgeUpdated() {
        await expect(this.cartBadge).toBeVisible({ timeout: TIMEOUTS.default });
        const badgeText = await this.cartBadge.textContent();
        const count = parseInt(badgeText.trim()) || 0;
        expect(count).toBeGreaterThan(0);
    }

    async getCartBadgeCount() {
        await this.cartBadge.waitFor({ state: 'visible', timeout: TIMEOUTS.default });
        const badgeText = await this.cartBadge.textContent();
        return parseInt(badgeText.trim()) || 0;
    }

    async expectCartPersistsAfterReload() {
        const countBefore = await this.getCartBadgeCount();
        await this.page.reload();
        await this.page.waitForLoadState('load');
        const countAfter = await this.getCartBadgeCount();
        expect(countAfter).toBe(countBefore);
        expect(countAfter).toBeGreaterThan(0);
    }

    async expectBadgeDecreasedAfterRemove(countBefore) {
        await this.page.waitForLoadState('load');

        // Poll because the badge updates asynchronously after removal
        await expect(async () => {
            const isVisible = await this.cartBadge.isVisible();
            if (isVisible) {
                const countAfter = await this.getCartBadgeCount();
                expect(countAfter).toBeLessThan(countBefore);
            } else {
                expect(isVisible).toBe(false);
            }
        }).toPass({ timeout: TIMEOUTS.default });
    }

    async clearCart() {
        await this.goToCartPage();

        let itemCount = await this.cartItem.count();
        while (itemCount > 0) {
            const deleteBtn = this.cartItem.first().locator('span.automation-btn-delete');
            await deleteBtn.waitFor({ state: 'visible', timeout: TIMEOUTS.default });
            await deleteBtn.click();

            await this.confirmRemoveBtn.waitFor({ state: 'visible', timeout: TIMEOUTS.default });
            await this.confirmRemoveBtn.click();

            await this.page.waitForLoadState('load');
            await this.page.waitForTimeout(500); 

            itemCount = await this.cartItem.count();
        }
    }
}

module.exports = { CartPage };