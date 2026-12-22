/// <reference types="cypress" />

describe('E2E Ecommerce Flow Automation Test', () => {
    it('E2E Test Flows w/ Design Plan -- Submit Order', () => {
        const productName = 'Nokia Edge';

        cy.visit('https://rahulshettyacademy.com/loginpagePractise/');

        cy.get('#username').type('rahulshettyacademy');
        cy.get('#password').type('Learning@830$3mK2');
        cy.contains('input', 'Sign In').click();
        cy.contains('Shop Name').should('be.visible');

        cy.get('app-card').should('have.length', 4);
        cy.get('app-card').filter(`:contains("${productName}")`).then($el => {
            cy.wrap($el).should('have.length', 1);
            cy.wrap($el).contains('button', 'Add').click();
        });
    });

    it('Cypress Filter Method\nParsing Output Strings and apply JS logic with promise', () => {
        const productName = 'Nokia Edge';

        cy.visit('https://rahulshettyacademy.com/loginpagePractise/');

        cy.get('#username').type('rahulshettyacademy');
        cy.get('#password').type('Learning@830$3mK2');
        cy.contains('input', 'Sign In').click();
        cy.contains('Shop Name').should('be.visible');

        cy.get('app-card').should('have.length', 4);
        cy.get('app-card').filter(`:contains("${productName}")`).then($el => {
            cy.wrap($el).should('have.length', 1);
            cy.wrap($el).contains('button', 'Add').click();
        });

        // Select First Card
        cy.get('app-card').eq(0).contains('button', 'Add').click();
        cy.contains('a', 'Checkout').click();

        // Validate Total
        let sum = 0;
        cy.get('tr td:nth-child(4) strong').each($el => {
            const amount = Number($el.text().split(' ')[1].trim());
            sum += amount;
        }).then(() => {
            expect(sum).to.be.lessThan(200000);

            cy.contains('h3', 'Total').parent().next().should($el => {
                const price = Number($el.text().split(' ')[1].trim());
                expect(sum).to.equal(price);
            });
        });

        cy.contains('button', 'Checkout').click();
        cy.get('#country').type('India');
        cy.wait(4000);

        cy.get('.suggestions ul li a').click();
        cy.get('.ng-untouched > .btn-success').click();
        cy.get('.alert-success').should('contain', 'Success!');

    });

})