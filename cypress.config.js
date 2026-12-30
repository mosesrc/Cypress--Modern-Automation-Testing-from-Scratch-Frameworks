const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const { addCucumberPreprocessorPlugin, } = require("@badeball/cypress-cucumber-preprocessor");

async function setupNodeEvents(on, config) {
  // implement node event listeners here
  require('cypress-mochawesome-reporter/plugin')(on);

  await addCucumberPreprocessorPlugin(on, config);
  on("file:preprocessor", createBundler({
    plugins: [createEsbuildPlugin(config)]
  }));

  // Make sure to return the config object object as it might have been modified by the plugin
  return config;
}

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
    setupNodeEvents,
    baseUrl: 'https://rahulshettyacademy.com',
    specPattern: [
      "cypress/integration/examples/*.js",
      "cypress/integration/api/*.js",
      "cypress/**/*.feature"
    ],
    screenshotsFolder: 'cypress/failures/screenshots'
  },
});
