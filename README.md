# Cypress E2E Testing Project

Este projeto contém testes end-to-end (E2E) automatizados para uma aplicação web usando Cypress. Os testes cobrem funcionalidades essenciais como cadastro de usuários, login, compras e logout.

## 📋 Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── Cadastro.cy.js      # Testes de cadastro de usuários
│   ├── Login.cy.js         # Testes de autenticação
│   ├── Compras.cy.js       # Testes de fluxo de compras
│   └── logout.cy.js        # Testes de logout
├── fixtures/
│   └── example.json        # Dados de teste estáticos
├── support/
│   ├── commands.js         # Comandos customizados do Cypress
│   └── e2e.js             # Configurações de suporte E2E
└── downloads/             # Arquivos baixados durante testes

cypress.config.js          # Configuração principal do Cypress
package.json              # Dependências e scripts do projeto
```

## 🚀 Funcionalidades Testadas

### Cadastro de Usuários
- Cadastro com dados válidos
- Validação de campos obrigatórios
- Geração dinâmica de dados de teste

### Autenticação
- Login com credenciais válidas
- Validação de tentativas de login inválidas
- Verificação de sessão do usuário

### Fluxo de Compras
- Navegação no catálogo de produtos
- Adição de itens ao carrinho
- Processo de checkout
- Validação de preços e totais

### Logout
- Logout seguro da aplicação
- Limpeza de sessão
- Redirecionamento para página inicial

## 🛠️ Tecnologias Utilizadas

- **Cypress 14.0.0** - Framework de testes E2E
- **JavaScript** - Linguagem de programação
- **Node.js** - Ambiente de execução
- **Faker.js** - Geração de dados de teste
- **Allure** - Relatórios de teste

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd cypress
```

2. Instale as dependências:
```bash
npm install
```

## ▶️ Executando os Testes

### Modo Interativo (Interface Gráfica)
```bash
npx cypress open
```

### Modo Headless (Linha de Comando)
```bash
npm run cy:run
```

### Executar Teste Específico
```bash
npx cypress run --spec "cypress/e2e/Cadastro.cy.js"
```

### Com Relatórios Allure
```bash
npm run cy:run        # Executa testes
npm run report:allure # Gera relatório
```

## 📊 Relatórios

O projeto gera relatórios de teste usando Allure:

- Relatórios salvos em `allure-report/`
- Resultados brutos em `allure-results/`

Para visualizar relatórios:
```bash
npm run report:allure
```

## 🔧 Configuração

### Cypress Config (cypress.config.js)
```javascript
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://www.automationexercise.com/',
    setupNodeEvents(on) {
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome') {
          launchOptions.args.push(
            '--disable-features=PasswordManager',
            '--disable-password-manager-reauthentication'
          );
        }
        return launchOptions;
      });
    }
  }
});
```

### Comandos Customizados
- `cy.login(email, password)` - Login básico
- `cy.signup(name, email)` - Cadastro básico
- `cy.addProductToCart(productName)` - Adicionar produto ao carrinho
- `cy.checkout()` - Finalizar compra
- `cy.completeSignup()` - Completar cadastro com dados da fixture
- `cy.fullSignup()` - Cadastro completo do início ao fim
- `cy.loginWithUserData()` - Login usando dados da fixture

## 📝 Convenções de Código

- Testes organizados por funcionalidade
- Uso de Page Objects para melhor manutenção
- Dados de teste centralizados em fixtures
- Nomenclatura descritiva para testes e seletores

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

##  Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Consulte a documentação do Cypress
- Verifique os logs de erro nos relatórios

---

**Nota**: Este projeto é parte de treinamentos internos e serve como exemplo de implementação de testes E2E com Cypress.