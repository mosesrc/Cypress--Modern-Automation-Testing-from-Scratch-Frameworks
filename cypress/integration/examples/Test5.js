/// <reference types="cypress" />

describe('Handling Child Window, Alerts, Popups', () => {
    it('Should handle child window', () => {
        const brightPointNavListTotal = 16;
        const brightpointLandingPageTitle = 'Secure Your Spot';

        cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
        cy.get('#opentab').then($el => {
            $el[0].href = 'https://www.brightpoint.edu/';
        }).invoke('removeAttr', 'target').click();

        cy.origin('https://www.brightpoint.edu', {
            args: { brightPointNavListTotal, brightpointLandingPageTitle }
        }, ({ brightPointNavListTotal, brightpointLandingPageTitle }) => {
            cy.get('.header_ribbon_row .js-nav-list .js-nav-item').should('have.length', brightPointNavListTotal);
            cy.get('h1.spotlight_title').should('contain.text', brightpointLandingPageTitle)
        });

    });

    it('Handling Web Tables', () => {
        //Check Boxes
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
        cy.get('tr td:nth-child(2)').each(($el, idx, $list) => {
            const text = $el.text();

            if (text.includes('Python')) { 
                cy.get("tr td:nth-child(2)").eq(idx).next().then(price => {
                    const priceText = price.text();
                    expect(priceText).to.equal('25');
                });
            }
        });
    });

    it('Handling Mouse Hover', () => {
        // Mouse Over
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/');

        cy.get('div.mouse-hover-content').invoke('show');
        cy.contains('Top').click();
        cy.url().should('include', 'top');

        // do a forceable click -- click on a hidden element
        cy.contains('Top').click({force: true});
        cy.url().should('include', 'top');

    });  
});