import './commands';

// Handle known React application exceptions

Cypress.on('uncaught:exception', (error) => {

    if (
        error.message.includes('Minified React error #418') ||
        error.message.includes('Minified React error #423') ||
        error.message.includes('Minified React error #329')
    ) {
        return false;
    }

});