
const { defineConfig } = require('cypress');

module.exports = defineConfig({

    viewportWidth: 1440,
    viewportHeight: 900,

    e2e: {

        baseUrl: 'https://staging-app.usetaskhive.com',

        setupNodeEvents(on, config) {
        },

    },

});
