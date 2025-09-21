class CartPage {
  verifyProductInCart(productName) {
    cy.contains(productName).should('be.visible');
  }

  removeProduct() {
    cy.get('.cart_quantity_delete').click();
  }

  verifyCartEmpty() {
    cy.contains('Cart is empty!').should('be.visible');
  }

  proceedToCheckout() {
    cy.get('.btn-default').contains('Proceed To Checkout').click();
  }

  registerLogin() {
    cy.contains('Register / Login').click();
  }

  fillDeliveryAddress() {
    // Assume address is pre-filled or use fixtures
  }

  fillBillingAddress() {
    // Assume address is pre-filled or use fixtures
  }

  placeOrder() {
    cy.get('.btn-default').contains('Place Order').click();
  }
}

export default CartPage;