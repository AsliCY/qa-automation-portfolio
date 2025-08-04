/// <reference types="cypress" />

describe('Shopping Cart Functionality - Regression Tests', { tags: '@regression' }, () => {
  beforeEach(() => {
    cy.visit('/');
    // Clear cart before each test
    cy.clearCart();
  });

  it('should add product to cart successfully', () => {
    // Navigate to a product
    cy.get('.product-item').first().find('.product-title a').click();
    
    // Add product to cart
    cy.get('#add-to-cart-button-1').click();
    
    // Verify success notification
    cy.get('.bar-notification.success').should('be.visible');
    cy.get('.bar-notification.success').should('contain', 'The product has been added to your shopping cart');
    
    // Verify cart count is updated
    cy.get('.cart-qty').should('contain', '(1)');
  });

  it('should update product quantity in cart', () => {
    // Add product to cart first
    cy.get('.product-item').first().find('.product-title a').click();
    cy.get('#add-to-cart-button-1').click();
    cy.get('.bar-notification.success').should('be.visible');
    
    // Navigate to cart
    cy.get('.ico-cart').click();
    
    // Update quantity
    cy.get('.qty-input').clear().type('3');
    cy.get('input[name="updatecart"]').click();
    
    // Verify quantity is updated
    cy.get('.qty-input').should('have.value', '3');
  });

  it('should remove product from cart', () => {
    // Add product to cart first
    cy.get('.product-item').first().find('.product-title a').click();
    cy.get('#add-to-cart-button-1').click();
    cy.get('.bar-notification.success').should('be.visible');
    
    // Navigate to cart
    cy.get('.ico-cart').click();
    
    // Remove product
    cy.get('.remove-from-cart').check();
    cy.get('input[name="updatecart"]').click();
    
    // Verify cart is empty
    cy.get('.order-summary-content').should('contain', 'Your Shopping Cart is empty!');
  });

  it('should calculate total price correctly', () => {
    // Add multiple products to cart
    cy.get('.product-item').eq(0).find('.product-title a').click();
    cy.get('#add-to-cart-button-1').click();
    cy.get('.bar-notification.success').should('be.visible');
    
    cy.visit('/');
    cy.get('.product-item').eq(1).find('.product-title a').click();
    cy.get('#add-to-cart-button-1').click();
    cy.get('.bar-notification.success').should('be.visible');
    
    // Navigate to cart
    cy.get('.ico-cart').click();
    
    // Verify total calculation
    cy.get('.product-subtotal').then($subtotals => {
      let expectedTotal = 0;
      $subtotals.each((index, element) => {
        const subtotal = parseFloat(Cypress.$(element).text().replace('$', ''));
        expectedTotal += subtotal;
      });
      
      cy.get('.order-total .value-summary strong').should('contain', expectedTotal.toFixed(2));
    });
  });

  it('should persist cart items across sessions', () => {
    // Add product to cart
    cy.get('.product-item').first().find('.product-title a').click();
    cy.get('#add-to-cart-button-1').click();
    cy.get('.bar-notification.success').should('be.visible');
    
    // Reload page
    cy.reload();
    
    // Verify cart persists
    cy.get('.cart-qty').should('contain', '(1)');
    
    // Navigate to cart and verify product is still there
    cy.get('.ico-cart').click();
    cy.get('.cart-item-row').should('have.length.greaterThan', 0);
  });

  it('should proceed to checkout from cart', () => {
    // Add product to cart
    cy.get('.product-item').first().find('.product-title a').click();
    cy.get('#add-to-cart-button-1').click();
    cy.get('.bar-notification.success').should('be.visible');
    
    // Navigate to cart
    cy.get('.ico-cart').click();
    
    // Accept terms and proceed to checkout
    cy.get('#termsofservice').check();
    cy.get('#checkout').click();
    
    // Should navigate to checkout or login page
    cy.url().should('match', /(checkout|login)/);
  });
});