class LoginPage {
  fillEmail(email) {
    cy.get('input[placeholder="Email Address"]').eq(0).type(email);
  }

  fillPassword(password) {
    cy.get('input[placeholder="Password"]').eq(0).type(password);
  }

  clickLogin() {
    cy.get('button').contains('Login').click();
  }

  login(email, password) {
    this.fillEmail(email);
    this.fillPassword(password);
    this.clickLogin();
  }

  verifyLoginSuccess() {
    cy.contains('Logged in as').should('be.visible');
  }

  verifyLoginError() {
    cy.contains('Your email or password is incorrect!').should('be.visible');
  }
}

export default LoginPage;