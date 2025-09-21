import { faker } from '@faker-js/faker';

describe('Cenário 2: Cadastro de Usuário', () => {
  it('Deve realizar cadastro com sucesso', () => {
    const userData = {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      password: faker.internet.password(),
      title: 'Mr',
      day: faker.number.int({ min: 1, max: 28 }).toString(),
      month: faker.number.int({ min: 1, max: 12 }).toString(),
      year: faker.number.int({ min: 1970, max: 2000 }).toString(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      company: faker.company.name(),
      address: faker.location.streetAddress(),
      country: 'United States',
      state: faker.location.state(),
      city: faker.location.city(),
      zipcode: faker.location.zipCode(),
      mobile: faker.phone.number()
    };

    cy.visit('/login');
    cy.get('input[placeholder*="Name"]').first().type(userData.name);
    cy.get('input[placeholder*="Email"]').eq(1).type(userData.email);
    cy.get('button').contains('Signup').click();

    cy.get('input[type="radio"][value="Mr"]').check();
    cy.get('input[type="password"]').first().type(userData.password);
    cy.get('select[name="days"]').select(userData.day);
    cy.get('select[name="months"]').select(userData.month);
    cy.get('select[name="years"]').select(userData.year);

    cy.get('input[name="first_name"]').type(userData.firstName);
    cy.get('input[name="last_name"]').type(userData.lastName);
    cy.get('input[name="company"]').type(userData.company);
    cy.get('input[name="address1"]').type(userData.address);
    cy.get('select[name="country"]').select(userData.country);
    cy.get('input[name="state"]').type(userData.state);
    cy.get('input[name="city"]').type(userData.city);
    cy.get('input[name="zipcode"]').type(userData.zipcode);
    cy.get('input[name="mobile_number"]').type(userData.mobile);

    cy.get('button').contains('Create Account').click();
    cy.contains('Account Created!').should('be.visible');
  });

  it('Deve mostrar erro para email inválido', () => {
    cy.visit('/login');

    cy.get('input[placeholder*="Name"]').first().type('Test User');
    cy.get('input[placeholder*="Email"]').eq(1).type('teste_email_sem_arroba');
    cy.get('button').contains('Signup').click();

    cy.url().should('include', '/login');

    cy.get('input[placeholder*="Email"]').eq(1).should('have.attr', 'type', 'email');
  });
});