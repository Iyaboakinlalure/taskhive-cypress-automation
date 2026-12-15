class SignupPage {

    getFirstNameInput() {
        return cy.get('#first-name');
    }

    getLastNameInput() {
        return cy.get('#last-name');
    }

    getEmailInput() {
        return cy.get('#email');
    }

    getPasswordInput() {
        return cy.get('input[type="password"]');
    }

    getCreateAccountButton() {
        return cy.contains('button', 'Create account');
    }


    visit() {
        cy.visit('/signup');
    }

    enterFirstName(firstName) {
        this.getFirstNameInput().type(firstName);
    }

    enterLastName(lastName) {
        this.getLastNameInput().type(lastName);
    }

    enterEmail(email) {
        this.getEmailInput().type(email);
    }

    enterPassword(password) {
        this.getPasswordInput().type(password, { log: false });
    }

    clickCreateAccount() {
        this.getCreateAccountButton().click();
    }

    createAccount(firstName, lastName, email, password) {
        this.enterFirstName(firstName);
        this.enterLastName(lastName);
        this.enterEmail(email);
        this.enterPassword(password);
        this.clickCreateAccount();
    }

}

export default SignupPage;