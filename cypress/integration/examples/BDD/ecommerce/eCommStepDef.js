import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../../../support/pageObjects/HomePage";

const homepage = new HomePage();

Given('I am on Ecommerce Page', () => {
    homepage.goTo('https://rahulshettyacademy.com/loginpagePractise/');
});

When('I login to the application', function () {
    const { username, password } = this.data['1'];

    this.productPage = homepage.login(username, password);

    this.productPage.pageValidation();
    this.productPage.getCardCount().should('eq', 4);
});

When('I login to the application portal', function (dataTable) {
    this.productPage = homepage.login(dataTable.rawTable[1][0], dataTable.rawTable[1][1]);
    this.productPage.pageValidation();
    this.productPage.getCardCount().should('eq', 4);
});

When('I add items to Cart and checkout', function () {
    const { productName } = this.data['1'];

    this.productPage.selectProduct(productName);
    this.productPage.selectFirstProduct();

    this.cartPage = this.productPage.goToCart();
});

When('validate the total price limit', function () {
    this.cartPage.sumOfProducts().should('be.lessThan', 200000).then((sum) => {
        cy.contains('h3', 'Total').parent().next().should($el => {
            const price = Number($el.text().split(' ')[1].trim());
            expect(sum).to.equal(price);
        });
    });
});

Then('select the country submit and verify Thank You', function () {
    const confirmationPage = this.cartPage.checkoutItems();
    confirmationPage.submitFormDetails('India');
    confirmationPage.getAlertMessage();
})