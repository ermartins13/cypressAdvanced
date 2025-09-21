class HomePage {
  visit() {
    cy.visit('/');
  }

  clickSignupLogin() {
    cy.get('a[href*="login"]').first().click();
  }

  clickProducts() {
    cy.contains('Products').click();
  }

  clickCart() {
    cy.get('a[href="/view_cart"]').click();
  }
}

export default HomePage;