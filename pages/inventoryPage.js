class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page
    this.inventoryItems = page.locator('.inventory_item')
    this.addToCartButtons = page.locator('.inventory_item button')
    this.cartLink = page.locator('.shopping_cart_link')
  }

  async goto() {
    await this.page.goto('/inventory.html')
  }

  async addFirstItemToCart() {
    await this.addToCartButtons.first().click()
  }

  async goToCart() {
    await this.cartLink.click()
  }
}

module.exports = { InventoryPage }

