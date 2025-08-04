// Custom commands for reusability

// Login command
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login');
  cy.get('#Email').type(email);
  cy.get('#Password').type(password);
  cy.get('input[value="Log in"]').click();
  cy.url().should('not.include', '/login');
});

// Registration command
Cypress.Commands.add('register', (userData) => {
  cy.visit('/register');
  cy.get('#gender-male').check();
  cy.get('#FirstName').type(userData.firstName);
  cy.get('#LastName').type(userData.lastName);
  cy.get('#Email').type(userData.email);
  cy.get('#Password').type(userData.password);
  cy.get('#ConfirmPassword').type(userData.password);
  cy.get('#register-button').click();
});

// Add to cart command
Cypress.Commands.add('addToCart', (productName) => {
  cy.contains('.product-title', productName).click();
  cy.get('#add-to-cart-button-1').click();
  cy.get('.bar-notification.success').should('be.visible');
});

// Clear cart command
Cypress.Commands.add('clearCart', () => {
  cy.visit('/cart');
  cy.get('body').then($body => {
    if ($body.find('.remove-from-cart').length > 0) {
      cy.get('.remove-from-cart').each($el => {
        cy.wrap($el).check();
      });
      cy.get('input[name="updatecart"]').click();
    }
  });
});

// Wait for element to be visible and interactable
Cypress.Commands.add('waitAndClick', (selector) => {
  cy.get(selector).should('be.visible').should('not.be.disabled').click();
});

// Custom assertion for text content
Cypress.Commands.add('shouldContainText', { prevSubject: 'element' }, (subject, text) => {
  cy.wrap(subject).should('contain.text', text);
});

// API request with authentication
Cypress.Commands.add('apiRequest', (method, url, body = {}) => {
  return cy.request({
    method: method,
    url: `https://petstore.swagger.io/v2${url}`,
    body: body,
    headers: {
      'Content-Type': 'application/json',
      'api_key': 'special-key'
    },
    failOnStatusCode: false
  });
});

// Generate random test data
Cypress.Commands.add('generateTestData', () => {
  const timestamp = Date.now();
  return {
    firstName: `Test${timestamp}`,
    lastName: `User${timestamp}`,
    email: `test${timestamp}@example.com`,
    password: 'TestPassword123!'
  };
});