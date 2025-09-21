describe('Cenário 4: Logout de Usuário', () => {
  it('Deve fazer logout com sucesso usando dados compartilhados', () => {
    cy.loginWithUserData();

    cy.contains('Logged in as').should('be.visible');

    cy.get('a').contains('Logout').click();

    cy.url().should('include', 'login');
    cy.contains('Login').should('be.visible');
  });
});