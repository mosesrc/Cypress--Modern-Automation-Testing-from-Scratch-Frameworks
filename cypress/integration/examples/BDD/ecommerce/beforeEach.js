beforeEach(function() {
    cy.fixture('section-11').then(data => {
        this.data = data;
    });
});