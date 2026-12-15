class ForgotPasswordPage {

    getEmailInput() {
        return cy.get('#email');
    }

    getResetButton() {
        return cy.contains('button', /^Reset$/);
    }

    getSuccessMessage() {
        return cy.contains('a reset link has been sent');
    }

    getBackToSignInLink() {
        return cy.contains('a', 'Back to sign in');
    }

    visit() {
        cy.visit('/forgot-password');
    }

    enterEmail(email) {
        this.getEmailInput().type(email);
    }

    clickReset() {
        this.getResetButton().click();
    }

    requestPasswordReset(email) {
        this.enterEmail(email);
        this.clickReset();
    }

}

export default ForgotPasswordPage;