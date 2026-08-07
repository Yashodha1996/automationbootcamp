const { expect } = require('@playwright/test');
const { BasePage } = require('../BasePage');
const { SELECTORS } = require('../../common/constants');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.loginTrigger = page.locator(SELECTORS.loginTrigger);
    this.searchButton = page.locator(SELECTORS.searchInput);
    this.cart = page.locator(SELECTORS.cartButton);
    this.languageButton = page.locator(SELECTORS.languageSwitch);
    this.cartBadge = page.locator(SELECTORS.cartBadge);
    this.darazLogo = page.locator(SELECTORS.darazLogo);
  }

  async open() {
    await this.goto('/');
    await this.waitForPageReady();
  }

  async expectHomeLoaded() {
    await expect(this.page).toHaveURL(/daraz\.lk/);
    await expect(this.page).toHaveTitle(/Daraz/i);
  }

  async expectHeaderElements() {
    await expect(this.loginTrigger).toBeVisible({ timeout: 10000 });
    await expect(this.searchButton).toBeVisible({ timeout: 10000 });
    await expect(this.cart).toBeVisible({ timeout: 10000 });
    await expect(this.languageButton).toBeVisible({ timeout: 10000 })
  }

  async expectGuestCartBadge() {

    const isVisible = await this.cartBadge.isVisible();

      if (isVisible) {
        const badgeText = (await this.cartBadge.textContent()) || '';
        const count = parseInt(badgeText.trim()) || 0;
        expect(count).toBe(0);
      } else {
        expect(isVisible).toBe(false);
      }
  
  }

  async clickLogo() {
    await this.darazLogo.first().click();
    await this.waitForPageReady();
  }
}

module.exports = { HomePage };
