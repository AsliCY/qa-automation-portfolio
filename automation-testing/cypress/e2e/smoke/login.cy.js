/// <reference types="cypress" />

describe('Login Functionality - Smoke Tests', { tags: '@smoke' }, () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should successfully login with valid credentials', () => {
    // Test positive login scenario
    cy.get('.ico-login').click();
    cy.url().should('include', '/login');
    
    cy.get('#Email').type('test@example.com');
    cy.get('#Password').type('password123');
    cy.get('input[value="Log in"]').click();
    
    // Verify successful login
    cy.get('.ico-account').should('be.visible');
    cy.get('.header-links .account').should('contain', 'test@example.com');
  });

  it('should show error message with invalid credentials', () => {
    // Test negative login scenario
    cy.get('.ico-login').click();
    cy.url().should('include', '/login');
    
    cy.get('#Email').type('invalid@example.com');
    cy.get('#Password').type('wrongpassword');
    cy.get('input[value="Log in"]').click();
    
    // Verify error message is displayed
    cy.get('.message-error').should('be.visible');
    cy.get('.message-error').should('contain', 'Login was unsuccessful');
  });

  it('should show validation error for empty email field', () => {
    cy.get('.ico-login').click();
    
    cy.get('#Password').type('password123');
    cy.get('input[value="Log in"]').click();
    
    // Verify validation error
    cy.get('#Email-error').should('be.visible');
    cy.get('#Email-error').should('contain', 'Please enter your email');
  });

  it('should show validation error for empty password field', () => {
    cy.get('.ico-login').click();
    
    cy.get('#Email').type('test@example.com');
    cy.get('input[value="Log in"]').click();
    
    // Verify validation error
    cy.get('#Password-error').should('be.visible');
    cy.get('#Password-error').should('contain', 'Please enter your password');
  });

  it('should navigate to registration page from login page', () => {
    cy.get('.ico-login').click();
    cy.get('.register-button').click();
    
    cy.url().should('include', '/register');
    cy.get('.page-title h1').should('contain', 'Register');
  });
});