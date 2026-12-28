import CartPage from "./CartPage";

class ProductPage {
    pageValidation() {
        cy.contains('Shop Name').should('be.visible');
    }

    verifyCardLimit(expectedCount) {
        cy.get('app-card').should('have.length', expectedCount);
    }

    // Instead of verifyCardLimit we should do getCardCount to keep the assertion out of the class object and in out test.
    getCardCount() {
        return cy.get('app-card').its('length');
    }


    selectFirstProduct() {
        cy.get('app-card').eq(0).contains('button', 'Add').click();
    }

    goToCart() {
        cy.contains('a', 'Checkout').click();
        return new CartPage();
    }

    selectProduct(productName) {
        cy.get('app-card').filter(`:contains("${productName}")`).then($el => {
            cy.wrap($el).should('have.length', 1);
            cy.wrap($el).contains('button', 'Add').click();
        });
    }
}

export default ProductPage;