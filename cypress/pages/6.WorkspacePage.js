class WorkspacePage {

    // Selectors

    getWorkspaceHeading() {
        return cy.contains('h1', 'Set up your workspace');
    }

    getOrganizationNameInput() {
        return cy.get('#org-name');
    }

    getBoardNameInput() {
        return cy.get('#board-name');
    }

    getKanbanButton() {
        return cy.contains('button', 'Kanban');
    }

    getCreateWorkspaceButton() {
        return cy.contains('button', 'Create workspace');
    }

    // Actions

    enterOrganizationName(organizationName) {
        this.getOrganizationNameInput().type(organizationName);
    }

    enterBoardName(boardName) {
        this.getBoardNameInput().type(boardName);
    }

    selectKanban() {
        this.getKanbanButton().click();
    }

    clickCreateWorkspace() {
        this.getCreateWorkspaceButton().click();
    }

    createWorkspace(organizationName, boardName) {
        this.enterOrganizationName(organizationName);
        this.enterBoardName(boardName);
        this.selectKanban();
        this.clickCreateWorkspace();
    }

}

export default WorkspacePage;