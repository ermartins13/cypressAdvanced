class SignupPage {
  fillName(name) {
    cy.get('[data-qa="signup-name"]').type(name);
  }

  fillEmail(email) {
    cy.get('[data-qa="signup-email"]').type(email);
  }

  clickSignup() {
    cy.get('[data-qa="signup-button"]').click();
  }

  signup(name, email) {
    this.fillName(name);
    this.fillEmail(email);
    this.clickSignup();
  }

  fillAccountDetails(title, password, day, month, year) {
    cy.get(`input[value="${title}"]`).check();
    cy.get('[data-qa="password"]').type(password);
    cy.get('[data-qa="days"]').select(day);
    cy.get('[data-qa="months"]').select(month);
    cy.get('[data-qa="years"]').select(year);
  }

  fillAddressDetails(firstName, lastName, company, address, country, state, city, zipcode, mobile) {
    cy.get('[data-qa="first_name"]').type(firstName);
    cy.get('[data-qa="last_name"]').type(lastName);
    cy.get('[data-qa="company"]').type(company);
    cy.get('[data-qa="address"]').type(address);
    cy.get('[data-qa="country"]').select(country);
    cy.get('[data-qa="state"]').type(state);
    cy.get('[data-qa="city"]').type(city);
    cy.get('[data-qa="zipcode"]').type(zipcode);
    cy.get('[data-qa="mobile_number"]').type(mobile);
  }

  clickCreateAccount() {
    cy.get('[data-qa="create-account"]').click();
  }

  verifyAccountCreated() {
    cy.contains('Account Created!').should('be.visible');
  }
}

export default SignupPage;