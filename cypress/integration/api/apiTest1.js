/// <reference types="cypress" />

describe('API Test Suite 1', () => {
    it('API Case 1', () => {
        cy.visit('https://rahulshettyacademy.com/angularAppdemo/');

        cy.intercept({
            method: 'GET',
            url: 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty'
        }, {
            statusCode: 200,
            body: [
                {
                    "book_name": "RobotFramework",
                    "isbn": "123",
                    "aisle": "324"
                }
            ]
        }).as('bookretrievals');

        cy.get('button[class="btn btn-primary"]').click();
        cy.wait('@bookretrievals').then(({ response }) => {
            cy.get('table tbody tr').should('have.length', response.body.length);
        });

        cy.get('p').should('have.text', 'Oops only 1 Book available');

        //length of the response array - rows of the table


    });
});