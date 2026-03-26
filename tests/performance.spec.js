const { test, expect } = require('@playwright/test')

test.describe('Performance', () => {
  const maxResponseTimeMs = 1200
  const maxPageLoadMs = 4000

  test('deve responder pagina inicial em tempo aceitavel', async ({ request, baseURL }) => {
    const url = new URL('/', baseURL).toString()
    const start = Date.now()
    const response = await request.get(url)
    const elapsed = Date.now() - start

    expect(response.status()).toBe(200)
    expect(elapsed).toBeLessThan(maxResponseTimeMs)
  })

  test('deve carregar pagina inicial dentro do limite esperado', async ({ page }) => {
    const start = Date.now()
    await page.goto('/', { waitUntil: 'load' })
    const elapsed = Date.now() - start

    await expect(page.locator('#user-name')).toBeVisible()
    expect(elapsed).toBeLessThan(maxPageLoadMs)
  })
})

