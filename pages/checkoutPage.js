class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page
    this.firstName = page.locator('#first-name')
    this.lastName = page.locator('#last-name')
    this.postalCode = page.locator('#postal-code')
    this.continueButton = page.locator('#continue')
    this.finishButton = page.locator('#finish')
    this.successHeader = page.getByText('Thank you for your order')
  }

  async fillInformation({ firstName, lastName, zipCode }) {
    await this.firstName.fill(firstName)
    await this.lastName.fill(lastName)
    await this.postalCode.fill(zipCode)
  }

  async continue() {
    await this.continueButton.click()
  }

  async finish() {
    await this.finishButton.click()
  }
}

module.exports = { CheckoutPage }

