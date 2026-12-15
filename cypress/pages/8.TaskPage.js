class TaskPage {

    // Create task selectors

    getTaskTitleInput() {
        return cy.get('[role="dialog"] textarea[placeholder="Task title"]');
    }

    getDescriptionInput() {
        return cy.get('#task-description[contenteditable="true"]', {
            timeout: 15000
        });
    }

    getAssigneeDropdown() {
        return cy.get('#task-owner');
    }

    getPriorityDropdown() {
        return cy.get('#task-priority');
    }

    getStatusDropdown() {
        return cy.get('#task-status');
    }

    getDueDateButton() {
        return cy.get('#task-due-date');
    }

    getCreateTaskButton() {
        return cy.contains('button', /^Create task$/);
    }


    // Edit task selectors

    getEditDescription() {
        return cy.get('[role="dialog"] [title="Click to edit"]');
    }

    getEditStatusDropdown() {
        return cy.contains('h6', /^Status$/)
            .parent()
            .find('[role="combobox"]');
    }

    getEditAssigneeDropdown() {
        return cy.get('[role="dialog"] button[role="combobox"]')
            .eq(2);
    }

    getEditPriorityDropdown() {
        return cy.contains('[role="dialog"] span', /^Priority$/)
            .parent()
            .find('select');
    }

    getEditDueDateButton() {
        return cy.contains('[role="dialog"] span', /^Due date$/)
            .parent()
            .find('button');
    }

    getSaveChangesButton() {
        return cy.contains('button', /^Save changes$/);
    }

    getDeleteTaskButton() {
        return cy.contains('button', /^Delete task$/);
    }


    // Create task actions

    enterTaskTitle(title) {
        this.getTaskTitleInput()
            .should('be.visible')
            .clear()
            .type(title);
    }

    enterDescription(description) {

        cy.get('[role="dialog"]').then(($dialog) => {

            if (!$dialog.find('#task-description:visible').length) {

                cy.contains('[role="dialog"]', /Add a description/i)
                    .should('be.visible');

                cy.get('[role="dialog"]')
                    .contains(/Add a description/i)
                    .click();
            }
        });

        this.getDescriptionInput()
            .should('be.visible')
            .click()
            .type(description);

        this.getDescriptionInput()
            .should('contain.text', description);
    }

    selectAssignee(assignee) {
        this.getAssigneeDropdown()
            .should('be.visible')
            .select(assignee);
    }

    selectPriority(priority) {
        this.getPriorityDropdown()
            .should('be.visible')
            .select(priority);
    }

    selectStatus(status) {
        this.getStatusDropdown()
            .should('be.visible')
            .select(status);
    }

    selectCalendarDay(day) {

    cy.contains(
        'button[aria-label*="December 2026"]:enabled, button[aria-label*="December"][aria-label*="2026"]:enabled',
        new RegExp(`^${day}$`)
    )
        .should('be.visible').and('be.enabled').click();

    }

    selectDueDate(day) {
        this.getDueDateButton()
            .should('be.visible')
            .click();

        this.selectCalendarDay(day);
    }

    fillTaskDetails(task) {

        this.enterTaskTitle(task.title);
        this.enterDescription(task.description);
        this.selectAssignee(task.assignee);
        this.selectPriority(task.priority);
        this.selectStatus(task.status);
        this.selectDueDate(task.dueDay);
    }

    clickCreateTask() {
        this.getCreateTaskButton()
            .should('be.visible')
            .click();
    }

    createTask(task) {
        this.fillTaskDetails(task);
        this.clickCreateTask();
    }


    // Edit task actions

    editDescription(description) {

        this.getEditDescription()
            .should('be.visible')
            .click();

        cy.get('[role="dialog"] [contenteditable="true"]')
            .should('be.visible')
            .click()
            .type('{selectall}{backspace}')
            .type(description);
    }

    editAssignee(assignee) {

        this.getEditAssigneeDropdown()
            .should('be.visible')
            .click();

        cy.contains('[role="option"]', assignee)
            .should('be.visible')
            .click();
    }

    editPriority(priority) {
        this.getEditPriorityDropdown()
            .should('be.visible')
            .select(priority);
    }

    editStatus(status) {

        this.getEditStatusDropdown()
            .should('be.visible')
            .click();

        cy.contains('[role="option"]', status)
            .should('be.visible')
            .click();
    }

    editDueDate(day) {

        this.getEditDueDateButton()
            .should('be.visible')
            .click();

        this.selectCalendarDay(day);
    }

    saveChanges() {
        this.getSaveChangesButton()
            .should('be.visible')
            .click();
    }

    updateTask(task) {

        this.enterTaskTitle(task.title);
        this.editDescription(task.description);
        this.editAssignee(task.assignee);
        this.editPriority(task.priority);
        this.editStatus(task.status);
        this.editDueDate(task.dueDay);
        this.saveChanges();
    }


    // Change task status

    changeTaskStatus(status) {
        this.editStatus(status);
        this.saveChanges();
    }


    // Delete task

    deleteTask() {

        cy.once('window:confirm', () => true);

        this.getDeleteTaskButton()
            .should('be.visible')
            .click();
    }


    // Assertions

    verifyTaskDetails(task) {

        this.getTaskTitleInput()
            .should('have.value', task.title);

        this.getEditDescription()
            .should('contain.text', task.description);

        this.getEditAssigneeDropdown()
            .should('contain.text', task.assignee);

        this.getEditPriorityDropdown()
            .should('have.value', task.priority);

        this.getEditStatusDropdown()
            .should('contain.text', task.status);

        this.getEditDueDateButton()
            .should('contain.text', task.editDueDate);
    }

}

export default TaskPage;