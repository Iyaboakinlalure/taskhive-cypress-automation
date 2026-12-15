
class DashboardPage {

    // Selectors

    getDashboardHeading() {
        return cy.contains('h1', 'Dashboard', {
            timeout: 15000
        });
    }

    getAccountMenu() {
        return cy.get('button[aria-haspopup="dialog"]', {
            timeout: 15000
        }).filter(':visible');
    }

    getSignOutButton() {
        return cy.contains('button', 'Sign out');
    }

    // Actions

    visit() {
        cy.visit('/dashboard');
    }

    openAccountMenu() {
        this.getAccountMenu()
            .scrollIntoView()
            .should('be.visible');

        this.getAccountMenu().click();
    }

    clickSignOut() {
        this.getSignOutButton()
            .should('be.visible')
            .click();
    }

    logout() {
        this.openAccountMenu();
        this.clickSignOut();
    }

}

export default DashboardPage;
