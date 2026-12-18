describe("Third Test Suite", () => {

    it("Click Academy Test", () => {

        //Check box Test
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
        cy.get('#checkBoxOption1').check().should('be.checked').and('have.value', 'option1');
        cy.get('#checkBoxOption1').uncheck().should('not.be.checked');
        cy.get('input[type=checkbox]').check(['option2', 'option3']);

        //Static Dropdown
        cy.get('select').select('option2').should('have.value', 'option2');

        // Auto Complete
        cy.get('#autocomplete').type('ind');

        //Dynamic Dropdowns
        cy.get('.ui-menu-item div').each(($el, idx, $list) => {
            if ($el.text() === 'India') {
                $el.click();
            }
        });

        // Visible - Invisible (Show/Hide)
        cy.get('#displayed-text').should('be.visible');
        cy.get('#hide-textbox').click();
        cy.get('#displayed-text').should('not.be.visible');
        cy.get('#show-textbox').click();
        cy.get('#displayed-text').should('be.visible');

        // Radio Buttons
        cy.get('[value="radio2"]').check().should('be.checked');
    });
});

