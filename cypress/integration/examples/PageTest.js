/// <reference types="cypress" />

import HomePage from '../../support/pageObjects/HomePage';

const homepage = new HomePage();

describe('Cypress Framework Part 1', () => {
    beforeEach(() => {
        cy.fixture('section-11').as('users');
    });

    it('Cypress Filter Method\nParsing Output Strings and apply JS logic with promise', () => {

        homepage.goTo('https://rahulshettyacademy.com/loginpagePractise/');

        cy.get('@users').then(data => {
            const { username, password, productName } = data[1];
            const productPage = homepage.login(username, password); // We can do this, but I don't like this because it couples the pages together. And classes should be stateless so we don't really need to do that.

            productPage.pageValidation();
            // cy.pause(); inspect in the middle of execution, kind of like a break point --- remove it when done!!!!! also there is cy.log() 
            // productPage.verifyCardLimit(4);
            productPage.getCardCount().should('eq', 4);
            productPage.selectProduct(productName);

            // Select First Card
            productPage.selectFirstProduct()
            const cartPage = productPage.goToCart();

            // Validate Total
            cartPage.sumOfProducts().should('be.lessThan', 200000).then((sum) => {
                cy.contains('h3', 'Total').parent().next().should($el => {
                    const price = Number($el.text().split(' ')[1].trim());
                    expect(sum).to.equal(price);
                });
            });

            const confirmationPage = cartPage.checkoutItems();

            confirmationPage.submitFormDetails('India');
            confirmationPage.getAlertMessage();
        });
    });
});



// ChatGPT's recommendation
/**
 * 
 * import HomePage from '../../support/pageObjects/HomePage';
import ProductPage from '../../support/pageObjects/ProductPage';
import CartPage from '../../support/pageObjects/CartPage';
import ConfirmationPage from '../../support/pageObjects/ConfirmationPage';

const homepage = new HomePage();
const productPage = new ProductPage();
const cartPage = new CartPage();
const confirmationPage = new ConfirmationPage();

describe('Cypress Framework Part 1', () => {

    beforeEach(() => {
        cy.fixture('section-11').as('users');
    });

    it('Successfully purchase products', () => {

        homepage.goTo('https://rahulshettyacademy.com/loginpagePractise/');

        // Login and select product using fixture data
        cy.get('@users').then(data => {
            const { username, password, productName } = data[1];

            homepage.login(username, password);

            productPage.pageValidation();
            productPage.getCardCount().should('eq', 4);
            productPage.selectProduct(productName);
        });

        // Select additional product
        productPage.selectFirstProduct();
        productPage.goToCart();

        // Validate total
        cartPage.sumOfProducts()
            .should('be.lessThan', 200000)
            .then(sum => {
                cy.contains('h3', 'Total')
                    .parent()
                    .next()
                    .should($el => {
                        const price = Number($el.text().split(' ')[1].trim());
                        expect(sum).to.equal(price);
                    });
            });

        // Checkout
        cartPage.checkoutItems();

        confirmationPage.submitFormDetails('India');
        confirmationPage.getAlertMessage()
            .should('contain', 'Success!');
    });
});
 */