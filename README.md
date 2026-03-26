# Automacao com Playwright - E-commerce

## Sobre
Projeto espelho do suite em Cypress, reescrito com Playwright + JavaScript, usando o site de exemplo `saucedemo`.

## Requisitos
- Node.js LTS (recomendado: 20+)
- npm

## Instalacao
```bash
cd playwright-ecommerce-automation
npm install
npx playwright install
```

## Execucao
### Rodar todos os testes (headless)
```bash
npm test
```

### Rodar com UI
```bash
npm run test:ui
```

### Rodar com navegador visivel
```bash
npm run test:headed
```

### Abrir report HTML
```bash
npm run report
```

## Variaveis de ambiente
- `BASE_URL`: sobrescreve a `baseURL` (padrao: `https://www.saucedemo.com`)

Exemplos:
```bash
BASE_URL=https://www.saucedemo.com npm test
```

No PowerShell:
```powershell
$env:BASE_URL="https://www.saucedemo.com"; npm test
```

## Observacao importante sobre URLs
No `saucedemo`, a rota `'/index.html'` pode carregar o HTML, mas nao renderizar a UI em alguns ambientes.
Por isso, os testes usam `page.goto('/')` para garantir que o app renderize o formulario de login corretamente.

## Estrutura
- `tests/`: specs
- `pages/`: Page Objects
- `utils/`: helpers/factories

