/// <reference types="cypress" />

describe('API Test Suite 3', () => {
    it('API Test - POST exist', () => {
        cy.request('POST', 'https://rahulshettyacademy.com/Library/Addbook.php', {
            "name": "Learn Appium Automation with Java",
            "isbn": "bcd",
            "aisle": "227",
            "author": "John foe"
        }).then(response => {
            expect(response.body).to.have.property("Msg", "Book Already Exists");
        });
    });

    it('API Test - POST', () => {
        cy.request('POST', 'https://rahulshettyacademy.com/Library/Addbook.php', {
            "name": "Ryan\'s Journey",
            "isbn": "acd",
            "aisle": "217",
            "author": "R Melz"
        }).then(response => {
            expect(response.body).to.have.property("Msg", "successfully added");
        });
    });
});