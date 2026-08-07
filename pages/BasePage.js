const { expect } = require('@playwright/test');
const { SELECTORS, TIMEOUTS } = require('../common/constants');
const { logInfo } = require('../util/loggers');
const { BASE_URL } = require('../common/constants');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await this.closePopup();
  }

  async waitForPageReady() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    
  }

  async closePopup() {
    try {
      const closeBtn = this.page.locator('.popup-close, .close-btn').first();
      
      if (await closeBtn.isVisible({ timeout: 5000 })) {
        await closeBtn.click();
        logInfo('Popup dismissed');
      } else {
        logInfo('No popup to dismiss');
      }
    } catch (error) {
      logInfo(`No popup to dismiss (${error.message})`);
    }
  }

  async expectVisible(locator, options = {}) {
    await expect(locator).toBeVisible({ timeout: TIMEOUTS.default, ...options });
  }
}

module.exports = { BasePage, SELECTORS, TIMEOUTS };
