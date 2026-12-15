
class LoginPage {

    // Selectors

    getEmailInput() {
        return cy.get('#email', {
            timeout: 15000
        });
    }

    getPasswordInput() {
    return cy.get('input[type="password"]', {
        timeout: 15000
    });
}

    getLoginButton() {
        return cy.contains('button', /Sign in/i, {
            timeout: 15000
        });
    }

    getForgotPasswordLink() {
        return cy.contains('a', /Forgot password/i);
    }

    getSignupLink() {
        return cy.get('a[href="/signup"]');
    }


    // Actions

    visit() {
        cy.visit('/login');

        this.getEmailInput()
            .should('be.visible')
            .and('be.enabled');

        this.getPasswordInput()
            .should('be.visible')
            .and('be.enabled');
    }

    enterEmail(email) {
        this.getEmailInput()
            .should('be.visible')
            .and('be.enabled')
            .type(email);

        this.getEmailInput()
            .should('have.value', email);
    }

    enterPassword(password) {
        this.getPasswordInput()
            .should('be.visible')
            .and('be.enabled')
            .type(password, {
                log: false
            });
    }

    clickLoginButton() {
        this.getLoginButton()
            .should('be.visible')
            .and('be.enabled');

        this.getLoginButton().click();
    }

    login(email, password) {

        if (email) {
            this.enterEmail(email);
        }

        if (password) {
            this.enterPassword(password);
        }

        this.clickLoginButton();
    }

    clickForgotPassword() {
        this.getForgotPasswordLink()
            .should('be.visible')
            .click();
    }

    clickSignup() {
        this.getSignupLink()
            .should('be.visible')
            .click();
    }

}

export default LoginPage;
