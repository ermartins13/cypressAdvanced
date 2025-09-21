import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import ProductPage from '../pages/ProductPage';
import CartPage from '../pages/CartPage';

Cypress.Commands.add('login', (email, password) => {
  const homePage = new HomePage();
  const loginPage = new LoginPage();

  homePage.visit();
  homePage.clickSignupLogin();
  loginPage.fillEmail(email);
  loginPage.fillPassword(password);
  loginPage.clickLogin();
});

Cypress.Commands.add('signup', (name, email) => {
  const homePage = new HomePage();
  const signupPage = new SignupPage();

  homePage.visit();
  homePage.clickSignupLogin();
  signupPage.fillName(name);
  signupPage.fillEmail(email);
  signupPage.clickSignup();
});

Cypress.Commands.add('addProductToCart', (productName) => {
  const productPage = new ProductPage();

  productPage.selectProduct(productName);
  productPage.addToCart();
});

Cypress.Commands.add('checkout', () => {
  const cartPage = new CartPage();

  cartPage.proceedToCheckout();
});

Cypress.Commands.add('completeSignup', () => {
  cy.fixture('userData').then((userData) => {
    const signupPage = new SignupPage();

    signupPage.fillAccountDetails(
      userData.title,
      userData.password,
      userData.day,
      userData.month,
      userData.year
    );
    signupPage.fillAddressDetails(
      userData.firstName,
      userData.lastName,
      userData.company,
      userData.address,
      userData.country,
      userData.state,
      userData.city,
      userData.zipcode,
      userData.mobile
    );
    signupPage.clickCreateAccount();
  });
});

Cypress.Commands.add('fullSignup', () => {
  cy.fixture('userData').then((userData) => {
    const homePage = new HomePage();
    const signupPage = new SignupPage();

    homePage.visit();
    homePage.clickSignupLogin();
    signupPage.fillName(userData.name);
    signupPage.fillEmail(userData.email);
    signupPage.clickSignup();

    cy.completeSignup();
  });
});

Cypress.Commands.add('loginWithUserData', () => {
  cy.fixture('userData').then((userData) => {
    cy.login(userData.email, userData.password);
  });
});
