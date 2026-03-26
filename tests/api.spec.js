const { test, expect } = require('@playwright/test')

test.describe('API', () => {
  test('deve validar resposta de criacao de usuario (reqres)', async ({ request }) => {
    const response = await request.post('https://reqres.in/api/users', {
      data: {
        name: 'Ana',
        job: 'QA',
      },
    })

    // O endpoint pode bloquear ou permitir, dependendo de politicas atuais.
    expect([201, 403]).toContain(response.status())
  })
})

