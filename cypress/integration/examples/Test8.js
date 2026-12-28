/// <reference types="cypress" />

describe('Cypress Framework Part 1', () => {
    beforeEach(() => {
        cy.fixture('section-11').as('users');
    });

    it('Cypress Filter Method\nParsing Output Strings and apply JS logic with promise', () => {

        cy.visit('https://rahulshettyacademy.com/loginpagePractise/');

        cy.get('@users').then(users => {
            const { username, password } = users[1];

            cy.get('#username').type(username);
            cy.get('#password').type(password);
        });

        cy.contains('input', 'Sign In').click();
        cy.contains('Shop Name').should('be.visible');

        cy.get('app-card').should('have.length', 4);

        cy.get('@users').then(({ 1: { productName } }) => {
            cy.get('app-card').filter(`:contains("${productName}")`).then($el => {
                cy.wrap($el).should('have.length', 1);
                cy.wrap($el).contains('button', 'Add').click();
            });
        })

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

        cy.contains('.suggestions ul li a', 'India', { timeout: 10000 }).click();
        cy.get('.ng-untouched > .btn-success').click();
        cy.get('.alert-success').should('contain', 'Success!');
    });
});