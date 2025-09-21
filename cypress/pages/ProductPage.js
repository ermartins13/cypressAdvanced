class ProductPage {
  selectProduct(productName) {
    cy.contains(productName).click();
  }

  addToCart() {
    cy.get('button[type="button"]').contains('Add to cart').click();
  }

  viewCart() {
    cy.get('u').contains('View Cart').click();
  }

  proceedToCheckout() {
    cy.get('.btn-default').contains('Proceed To Checkout').click();
  }

  fillOrderComment(comment) {
    cy.get('.form-control').type(comment);
  }

  placeOrder() {
    cy.get('.btn-default').contains('Place Order').click();
  }

  fillPaymentDetails(name, cardNumber, cvc, expiryMonth, expiryYear) {
    cy.get('[data-qa="name-on-card"]').type(name);
    cy.get('[data-qa="card-number"]').type(cardNumber);
    cy.get('[data-qa="cvc"]').type(cvc);
    cy.get('[data-qa="expiry-month"]').type(expiryMonth);
    cy.get('[data-qa="expiry-year"]').type(expiryYear);
  }

  confirmOrder() {
    cy.get('[data-qa="pay-button"]').click();
  }

  verifyOrderSuccess() {
    cy.contains('Order Placed!').should('be.visible');
  }
}

export default ProductPage;