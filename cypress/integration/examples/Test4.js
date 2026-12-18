/// <reference types="cypress" />

describe('Popup Section Test Suite', () => {
    it('Cypress Auto Handling Alerts', () => {
         cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
         cy.get('#alertbtn').click();
         cy.get('#confirmbtn').click();

         // Window Alert
         cy.on('window:alert', (str) => {
            // Mocha
            expect(str).to.equal('Hello , share this practice page and share your knowledge');
         });

         // Window Confirm
          cy.on('window:confirm', (str) => {
            // Mocha
            expect(str).to.equal('Hello , Are you sure you want to confirm?');
         });
    });
});