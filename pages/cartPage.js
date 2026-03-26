class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page
    this.checkoutButton = page.locator('#checkout')
  }

  async goto() {
    await this.page.goto('/cart.html')
  }

  async checkout() {
    await this.checkoutButton.click()
  }
}

module.exports = { CartPage }

