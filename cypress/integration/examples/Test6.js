/// <reference types="cypress" />
/// <reference types="cypress-iframe" />

describe('Automate Frames, Child Windows, and Calendars', () => {
    beforeEach(() => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
        cy.get('#opentab').then(el => el.prop('href', 'https://dequeuniversity.com/demo/dream'));
    });

    it('Child Windows', () => {
        cy.get('#opentab').then($el => {
            const url = $el.prop('href');
            cy.visit(url);


            cy.origin(url, () => {
                cy.get('#departure_date_label > div.container.white.date-picker').click({ force: true });
            });
        });
    });

    it('HTML Frames Test', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
        cy.frameLoaded('#courses-iframe');

        cy.iframe().find("a[href*='mentorship']").eq(0).click();
        cy.wait(5000);
        cy.iframe().find("h1[class*='pricing-title']").should('have.length', 2);
    });
});