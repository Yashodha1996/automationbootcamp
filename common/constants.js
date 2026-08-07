const BASE_URL = process.env.BASE_URL || 'https://www.daraz.lk';

const SELECTORS = {

  // --- Auth / Login ---
  loginTrigger: '#anonLogin',
  accountTrigger: '#myAccountTrigger',
  logoutButton: '#account-popup-logout',
  loginError: 'div[class*="iweb-toast-wrap"]',
  dialogClose: '.next-dialog-close',
  languageSwitch: '#topActionSwitchLang',

  // --- Search ---
  searchInput: 'input[placeholder="Search in Daraz"]',  suggestList: 'div[class^="suggest-list"], [class*="search-box"] [class*="suggest"]',
  productList: 'div[data-qa-locator="general-products"]',
  productItem: 'div[data-qa-locator="product-item"]',
  noResults: 'div[class*="jG0xV"]',

  // --- Filters ---
  priceMin: 'input[placeholder="Min"]',
  priceMax: 'input[placeholder="Max"]',
  priceApply: 'button.ant-btn-primary',
  brandFilter: 'input[businesstype="brand"][businessvalue="{brand}"]',

  // --- Product Page ---
  addToCartBtn: 'button[class*="pdp-button_theme_orange"]',
  buyNowBtn: 'button[class*="pdp-button_theme_blue"]',

  // --- Cart ---
  cartButton: '#topActionHeader svg',
  cartBadge: '#topActionCartNumber',
  cartItem: 'div[class="cart-item-inner"]',
  deleteItemBtn: 'span.lazada-ic-Delete',
  confirmRemoveBtn: 'button[class*="next-btn-primary"]',

  // --- Navigation ---
  darazLogo: 'a[data-spm="dhome"]',

};

const ROUTES = {
  home: '/',
  catalog: '/catalog/',
};

const TIMEOUTS = {
  default: 15000,
  navigation: 30000,
};

module.exports = { BASE_URL, SELECTORS, TIMEOUTS };
