class ConfirmationPage {
    submitFormDetails(input) {
        cy.submitFormDetails(input);
    }

    getAlertMessage() {
        cy.get('.alert-success').should('contain', 'Success!');
    }
}

export default ConfirmationPage;