
import SignupPage from '../pages/1.SignupPage';
import WorkspacePage from '../pages/6.WorkspacePage';
import LoginPage from '../pages/2.LoginPage';
import ForgotPasswordPage from '../pages/3.ForgotPasswordPage';
import DashboardPage from '../pages/4.DashboardPage';

const signupPage = new SignupPage();
const workspacePage = new WorkspacePage();
const loginPage = new LoginPage();
const forgotPasswordPage = new ForgotPasswordPage();
const dashboardPage = new DashboardPage();

describe('Authentication and Session Management', () => {

    let user;

    beforeEach(() => {
        cy.fixture('user').then((userData) => {
            user = userData;
        });
    });

    it('Should navigate to the signup page', () => {

        signupPage.visit();

        cy.location('pathname').should('equal', '/signup');

        signupPage.getCreateAccountButton()
            .should('be.visible')
            .and('be.enabled');
    });

    it('Should register a new user and request email verification', () => {

        signupPage.visit();

        cy.env(['signupEmail', 'signupPassword']).then(
            ({ signupEmail, signupPassword }) => {

                const [username, domain] = signupEmail.split('@');
                const uniqueEmail = `${username}+${Date.now()}@${domain}`;

                signupPage.createAccount(
                    user.firstName,
                    user.lastName,
                    uniqueEmail,
                    signupPassword
                );
            }
        );

        cy.contains('Check your email', { timeout: 15000 })
            .should('be.visible');
    });

    it('Should sign in with valid credentials', () => {

        loginPage.visit();

        cy.env(['email', 'password']).then(({ email, password }) => {
            loginPage.login(email, password);
        });

        dashboardPage.getDashboardHeading().should('be.visible');
        cy.location('pathname').should('equal', '/dashboard');
    });

    it('Should reject an incorrect password', () => {

        loginPage.visit();

        cy.env(['email']).then(({ email }) => {
            loginPage.login(email, user.wrongPassword);
        });

        cy.location('pathname').should('equal', '/login');
        loginPage.getLoginButton().should('be.visible');
    });

    it('Should reject an unregistered email address', () => {

        loginPage.visit();

        cy.env(['password']).then(({ password }) => {
            loginPage.login(user.unknownEmail, password);
        });

        cy.location('pathname').should('equal', '/login');
        loginPage.getLoginButton().should('be.visible');
    });

    it('Should display a confirmation after requesting a password reset', () => {

        loginPage.visit();
        loginPage.clickForgotPassword();

        cy.location('pathname').should('equal', '/forgot-password');
        cy.env(['email']).then(({ email }) => {
            forgotPasswordPage.requestPasswordReset(email);
        });

        forgotPasswordPage.getSuccessMessage().should('be.visible');
        forgotPasswordPage.getBackToSignInLink().should('be.visible');
    });

    it('Should maintain the user session after reloading the page', () => {

        loginPage.visit();

        cy.env(['email', 'password']).then(({ email, password }) => {
            loginPage.login(email, password);
        });

        dashboardPage.getDashboardHeading().should('be.visible');

        cy.reload();

        dashboardPage.getDashboardHeading().should('be.visible');
        cy.location('pathname').should('equal', '/dashboard');
    });

    it('Should sign out and prevent access to a protected page', () => {

        loginPage.visit();

        cy.env(['email', 'password']).then(({ email, password }) => {
            loginPage.login(email, password);
        });

        dashboardPage.getDashboardHeading().should('be.visible');

        dashboardPage.logout();

        cy.location('pathname').should('equal', '/login');

        dashboardPage.visit();

        cy.location('pathname').should('equal', '/login');
        loginPage.getLoginButton().should('be.visible');
    });

});
