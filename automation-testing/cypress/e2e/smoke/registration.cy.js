/// <reference types="cypress" />

describe('User Registration - Smoke Tests', { tags: '@smoke' }, () => {
  beforeEach(() => {
    cy.visit('/register');
  });

  it('should successfully register a new user with valid data', () => {
    // Generate unique test data
    cy.generateTestData().then((testData) => {
      cy.get('#gender-male').check();
      cy.get('#FirstName').type(testData.firstName);
      cy.get('#LastName').type(testData.lastName);
      cy.get('#Email').type(testData.email);
      cy.get('#Password').type(testData.password);
      cy.get('#ConfirmPassword').type(testData.password);
      cy.get('#register-button').click();
      
      // Verify successful registration
      cy.get('.result').should('contain', 'Your registration completed');
      cy.get('.register-continue-button').should('be.visible');
    });
  });

  it('should show error for invalid email format', () => {
    cy.get('#gender-female').check();
    cy.get('#FirstName').type('Jane');
    cy.get('#LastName').type('Doe');
    cy.get('#Email').type('invalid-email');
    cy.get('#Password').type('Password123!');
    cy.get('#ConfirmPassword').type('Password123!');
    cy.get('#register-button').click();
    
    // Verify email validation error
    cy.get('#Email-error').should('be.visible');
    cy.get('#Email-error').should('contain', 'Wrong email');
  });

  it('should show error when password confirmation does not match', () => {
    cy.generateTestData().then((testData) => {
      cy.get('#gender-male').check();
      cy.get('#FirstName').type(testData.firstName);
      cy.get('#LastName').type(testData.lastName);
      cy.get('#Email').type(testData.email);
      cy.get('#Password').type(testData.password);
      cy.get('#ConfirmPassword').type('DifferentPassword123!');
      cy.get('#register-button').click();
      
      // Verify password confirmation error
      cy.get('#ConfirmPassword-error').should('be.visible');
      cy.get('#ConfirmPassword-error').should('contain', 'The password and confirmation password do not match');
    });
  });

  it('should show validation errors for required fields', () => {
    cy.get('#register-button').click();
    
    // Verify all required field errors are displayed
    cy.get('#FirstName-error').should('contain', 'First name is required');
    cy.get('#LastName-error').should('contain', 'Last name is required');
    cy.get('#Email-error').should('contain', 'Email is required');
    cy.get('#Password-error').should('contain', 'Password is required');
    cy.get('#ConfirmPassword-error').should('contain', 'Password is required');
  });

  it('should enforce minimum password length', () => {
    cy.generateTestData().then((testData) => {
      cy.get('#gender-male').check();
      cy.get('#FirstName').type(testData.firstName);
      cy.get('#LastName').type(testData.lastName);
      cy.get('#Email').type(testData.email);
      cy.get('#Password').type('123');
      cy.get('#ConfirmPassword').type('123');
      cy.get('#register-button').click();
      
      // Verify password length error
      cy.get('#Password-error').should('be.visible');
      cy.get('#Password-error').should('contain', 'The password should have at least 6 characters');
    });
  });
});