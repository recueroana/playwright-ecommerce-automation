const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/loginPage')
const { InventoryPage } = require('../pages/inventoryPage')
const { CartPage } = require('../pages/cartPage')
const { CheckoutPage } = require('../pages/checkoutPage')
const { createUser } = require('../utils/dataFactory')

test.describe('Checkout', () => {
  test('deve concluir o processo de finalizacao da compra', async ({ page }) => {
    const login = new LoginPage(page)
    const inventory = new InventoryPage(page)
    const cart = new CartPage(page)
    const checkout = new CheckoutPage(page)
    const user = createUser()

    await login.goto()
    await login.login('standard_user', 'secret_sauce')
    await expect(page).toHaveURL(/\/inventory/)

    await inventory.addFirstItemToCart()
    await inventory.goToCart()
    await expect(page).toHaveURL(/\/cart/)

    await cart.checkout()
    await expect(page).toHaveURL(/\/checkout-step-one/)

    await checkout.fillInformation(user)
    await checkout.continue()
    await expect(page).toHaveURL(/\/checkout-step-two/)

    await checkout.finish()
    await expect(checkout.successHeader).toBeVisible()
  })
})

