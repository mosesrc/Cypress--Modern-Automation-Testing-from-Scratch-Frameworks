// describe('My First Test Suite', function () {
//     it('Does not do much!', () => {
//         console.log('First Test!');
//         cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
//         //fixture - for data
//         //integration - tests...we set this in the config file
//         //plugins - handle cypress events - won't use much
//         //support - reusable methods - test cases scan by default
//     });

// });

describe('My First Test Suite', function () {
    it('Does not do much!', () => {
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
        cy.get('.search-keyword').type('ca');
        cy.wait(2000);
        cy.get('.product:visible').should('have.length', 4);

        //Parent - Child Chaining
        cy.get('.products').find('.product').should('have.length', 4);

        cy.get('.products').find('.product').eq(2).contains('ADD TO CART').click();

        cy.get('.products').find('.product').each(($el, indexed, $list) => {
            const textVeg = $el.find('h4.product-name').text();
            if (textVeg.includes("Cashew")) {
                 cy.wrap($el).find('button').click();
            };
        });

        cy.get('.brand.greenLogo').then(logo => {
            cy.log(logo.text());
        })

        
        cy.get('.products').as('productLocator');
        cy.get('@productLocator').find('.product').each((el, idx, list) => cy.log(el.text()));

        cy.get('.brand').should('have.text', 'GREENKART');
        
    });
});
