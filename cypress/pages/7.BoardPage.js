
class BoardPage {

    // Selectors

    getCreateBoardButton() {
        return cy.get('button[title="Create board"]');
    }

    getBoardNameInput() {
        return cy.get('#board-create-name');
    }

    getBoardType(boardType) {
        return cy.contains('button', boardType);
    }

    getConfirmCreateBoardButton() {
        return cy.get('[role="dialog"]')
            .contains('button', 'Create board');
    }

    getBoardLink(boardName) {
        return cy.contains('nav a', boardName, {
            timeout: 15000
        });
    }

    getBoardHeading(boardName) {
        return cy.contains('h1', boardName, {
            timeout: 15000
        });
    }

   getCreateTaskButton() {
    return cy.contains(
        'button[aria-haspopup="menu"]',
        /Create/,
        { timeout: 15000 }
    );
}

getTaskMenuOption() {
    return cy.get('[role="menu"]', {
        timeout: 15000
    })
        .should('be.visible').contains('Task');
}

    getSearchInput() {
        return cy.get('input[aria-label="Search tasks by title or ID"]');
    }

    getStatusColumn(status) {
        return cy.contains('section header', status, {
            timeout: 15000
        }).closest('section');
    }

    getTaskCard(title) {
        return cy.contains('[draggable="true"]', title, {
            timeout: 15000
        });
    }

    getBoardSettingsButton() {
        return cy.get('button[aria-label="Board settings"]');
    }

    // Actions

    clickCreateBoard() {
        this.getCreateBoardButton().click();
    }

    enterBoardName(boardName) {
        this.getBoardNameInput().clear().type(boardName);
    }

    selectBoardType(boardType) {
        this.getBoardType(boardType).click();
    }

    confirmCreateBoard() {
        this.getConfirmCreateBoardButton().click();
    }

    createBoard(boardName, boardType) {

        cy.intercept('POST', '**/api/boards')
            .as('createBoard');

        this.clickCreateBoard();
        this.enterBoardName(boardName);
        this.selectBoardType(boardType);
        this.confirmCreateBoard();

        cy.wait('@createBoard')
            .its('response.statusCode')
            .should('eq', 200);

        cy.location('pathname', { timeout: 15000 })
            .should('include', '/board/');

        this.getBoardLink(boardName)
            .should('be.visible');
    }

    openBoard(boardName) {

        this.getBoardLink(boardName)
            .should('be.visible')
            .click();

        cy.location('pathname', { timeout: 15000 })
            .should('include', '/board/');
    }

clickCreateTask() {

    cy.log('Opening Create dropdown');

    this.getCreateTaskButton()
        .should('be.visible')
        .trigger('pointerdown', {
            button: 0,
            ctrlKey: false,
            pointerType: 'mouse'
        });

    this.getCreateTaskButton()
        .should('have.attr', 'aria-expanded', 'true');

    cy.log('Selecting Task from dropdown');

    this.getTaskMenuOption()
        .should('be.visible')
        .click();

}

    openTask(title) {
        this.getTaskCard(title).find('[role="button"]').should('be.visible').click();
    }

    searchForTask(title) {
        this.getSearchInput().clear().type(title);
    }

    // Assertions

    verifyTaskStatus(title, status) {
        this.getStatusColumn(status).contains('[draggable="true"]', title).should('be.visible');
    }

}

export default BoardPage;
