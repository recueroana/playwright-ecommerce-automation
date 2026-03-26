const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/loginPage')

test.describe('Security', () => {
  test('nao deve autenticar com credenciais invalidas', async ({ page }) => {
    const login = new LoginPage(page)
    await login.goto()
    await login.login('invalid_user', 'invalid_password')

    await expect(page).not.toHaveURL(/\/inventory/)
    await expect(page.locator('#user-name')).toBeVisible()
  })

  test('nao deve executar payload de XSS no formulario de login', async ({ page }) => {
    const login = new LoginPage(page)

    page.on('dialog', async (dialog) => {
      throw new Error(`Dialog disparado (possivel XSS): ${dialog.message()}`)
    })

    await login.goto()
    await login.login("<script>alert('xss')</script>", "</script><img src=x onerror=alert('xss')>")

    await expect(page.locator('#user-name')).toBeVisible()
  })

  test('nao autenticado nao deve ter acesso ao inventario (smoke)', async ({ page }) => {
    const response = await page.goto('/inventory.html', { waitUntil: 'domcontentloaded' })

    // Em alguns ambientes /inventory.html pode retornar 404 publicamente.
    // O objetivo e garantir que nao haja acesso ao inventario sem login.
    const status = response ? response.status() : 0
    expect([0, 200, 302, 404]).toContain(status)

    const bodyText = (await page.textContent('body'))?.toLowerCase() || ''
    const hasLoginForm = (await page.locator('#user-name').count()) > 0
    const looksLikeNotFound = bodyText.includes('404') || bodyText.includes('not found')

    expect(hasLoginForm || looksLikeNotFound).toBeTruthy()
  })
})

