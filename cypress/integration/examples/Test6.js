/// <reference types="cypress" />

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

    it('Automating Calendars', () => {
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/');
        cy.contains('a', 'Top Deals').invoke('removeAttr', 'target').click();

        const months = {
            0: 'January',
            1: 'February',
            2: 'March',
            3: 'April',
            4: 'May',
            5: 'June',
            6: 'July',
            7: 'August',
            8: 'September',
            9: 'October',
            10: 'November',
            11: 'December'
        }
        const specificDate = new Date(2027, 5, 15);

        cy.get('div.react-date-picker__wrapper').click();
        cy.get('button.react-calendar__navigation__label').click();
        cy.get('button.react-calendar__navigation__label').click();
        cy.contains('button', specificDate.getFullYear()).click();
        cy.contains('button', months[specificDate.getUTCMonth()]).click();
        cy.contains('div.react-calendar__month-view__days > button.react-calendar__tile', specificDate.getDate()).click();

        cy.get('div.react-date-picker__inputGroup input[name="day"]').should($el => {
            const date = specificDate.getDate();
            expect(Number($el.prop('value'))).to.equal(date);
        });

        cy.get('div.react-date-picker__inputGroup input[name="month"]').should($el => {
            const date = specificDate.getUTCMonth() + 1;
            expect(Number($el.prop('value'))).to.equal(date);
        });

        cy.get('div.react-date-picker__inputGroup input[name="year"]').should($el => {
            const date = specificDate.getFullYear();
            expect(Number($el.prop('value'))).to.equal(date);
        });

        cy.get('div.react-date-picker__inputGroup input[name="date"]').should($el => {
            const date = specificDate.toISOString().split('T')[0];
            expect($el.prop('value').trim()).to.equal(date);
        });
    });


    // ChatGPT
    it('Should select and display the correct calendar date', () => {
        const specificDate = new Date(2027, 5, 15);

        const year = specificDate.getFullYear();
        const month = specificDate.getMonth() + 1;
        const day = specificDate.getDate();

        const monthName = specificDate.toLocaleString('en-US', {
            month: 'long'
        });

        const formattedDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        // Navigate
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/');

        cy.contains('a', 'Top Deals')
            .invoke('removeAttr', 'target')
            .click();

        // Select date
        cy.get('div.react-date-picker__wrapper').click();

        cy.get('button.react-calendar__navigation__label').click();
        cy.get('button.react-calendar__navigation__label').click();

        cy.contains('button.react-calendar__tile', year).click();
        cy.contains('button.react-calendar__tile', monthName).click();
        cy.contains('button.react-calendar__tile', new RegExp(`^${day}$`)).click();

        // Validate date
        cy.get('input[name="day"]').should('have.value', String(day));
        cy.get('input[name="month"]').should('have.value', String(month));
        cy.get('input[name="year"]').should('have.value', String(year));
        cy.get('input[name="date"]').should('have.value', formattedDate);
    });

});