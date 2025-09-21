describe('Cenário 1: Login de Usuário', () => {
  it('Deve fazer login com sucesso usando dados compartilhados', () => {
    cy.fixture('userData').then((userData) => {
      cy.visit('/login');
      cy.get('input[placeholder*="Name"]').first().type(userData.name);
      cy.get('input[placeholder*="Email"]').eq(1).type(userData.email);
      cy.get('button').contains('Signup').click();

      cy.get('body').then($body => {
        if ($body.text().includes('Email Address already exist!')) {
          cy.loginWithUserData();
        } else {
          cy.completeSignup();
          cy.get('a').contains('Continue').click();
        }
      });
    });

    cy.get('a').contains('Logout').click();

    cy.loginWithUserData();
    cy.contains('Logged in as').should('be.visible');
  });

  it('Deve mostrar erro para credenciais inválidas', () => {
    cy.visit('/login');
    cy.get('input[type="email"]').first().type('invalid@example.com');
    cy.get('input[type="password"]').first().type('wrongpassword');
    cy.get('button[type="submit"]').first().click();
    cy.contains('Your email or password is incorrect!').should('be.visible');
  });
});
