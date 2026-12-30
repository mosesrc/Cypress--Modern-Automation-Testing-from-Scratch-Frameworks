/// <reference types="cypress" />

describe('API Test Suite 2', () => {
    it('API Securty Scenarios Section', () => {
        cy.visit("https://rahulshettyacademy.com/angularAppdemo/");
        cy.intercept('GET', 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty', (req) => {
            req.url = "https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=testname";
            req.continue((res) => {
                // expect(res.statusCode).to.equal(403);
            });
        }).as('dummyUrl');

        cy.get('button[class="btn btn-primary"]').click();
        cy.wait('@dummyUrl');
    });
});