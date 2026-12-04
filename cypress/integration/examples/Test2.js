describe("Second Test Suite", () => {
    it('Open Cart Test', () => {
        const targetBtnsIndex = [0, 2, 6];

        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
        cy.get('.products').as('productLocator');
        targetBtnsIndex.forEach(btnIdx => {
            cy.get('@productLocator').find('.product').eq(btnIdx).find('button').click();
        });

        cy.get('.cart-icon').click();

        cy.get('.action-block').contains('PROCEED TO CHECKOUT').click();

        cy.get('button').contains('Place Order').click();
    })
})