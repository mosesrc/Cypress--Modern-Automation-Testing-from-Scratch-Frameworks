const { defineConfig } = require("cypress");
// const browserify = require("@cypress/browserify-preprocessor");
// const { addCucumberPreprocessorPlugin, } = require("@badeball/cypress-cucumber-preprocessor");
// const { preprendTransformerToOptions } = require("@badeball/cypress-cucumber-preprocessor/browserify");

module.exports = defineConfig({
  projectId: "tkw7jb",
  manageBrowserMemory: true,
  numTestsKeptInMemory: 5,
  defaultCommandTimeout: 6000,
  chromeWebSecurity: false,
  env: {},
  retries: {
    runMode: 1,
  },
  video: true,
  reporter: 'cypress-mochawesome-reporter',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    baseUrl: 'https://rahulshettyacademy.com',
    specPattern: 'cypress/integration/examples/*.js',
    screenshotsFolder: 'cypress/failures/screenshots'
  },
});
