class CollaborationPage {

    getMembersButton() {
        return cy.contains('button', /^Members/);
    }

    getFirstNameInput() {
        return cy.get('#invite-first-name');
    }

    getLastNameInput() {
        return cy.get('#invite-last-name');
    }

    getInviteEmailInput() {
        return cy.get('#invite-email');
    }


    getCommentInput() {
        return cy.get('textarea[placeholder*="Add a comment"]');
    }

    getPostCommentButton() {
        return cy.contains('button', /^Post$/);
    }


    getAssigneeFilter(assignee) {
        return cy.get(
            `button[aria-label="Show tasks assigned to ${assignee}"]`
        );
    }

    getSearchInput() {
        return cy.get(
            'input[aria-label="Search tasks by title or ID"]'
        );
    }

    openMembers() {
        this.getMembersButton().should('be.visible').click();
    }

    addComment(comment) {
        this.getCommentInput()
            .should('be.visible')
            .type(comment);

        this.getPostCommentButton()
            .should('be.enabled')
            .click();
    }

    verifyComment(comment) {
        cy.contains('[role="dialog"]', comment)
            .should('be.visible');
    }

    filterByAssignee(assignee) {
        this.getAssigneeFilter(assignee)
            .should('be.visible')
            .click();

        this.getAssigneeFilter(assignee)
            .should('have.attr', 'aria-pressed', 'true');
    }

    searchForTask(keyword) {
        this.getSearchInput()
            .should('be.visible')
            .clear()
            .type(keyword);
    }

}

export default CollaborationPage;