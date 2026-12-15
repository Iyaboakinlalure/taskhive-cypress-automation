import LoginPage from '../pages/2.LoginPage.js';
import DashboardPage from '../pages/4.DashboardPage.js';
import BoardPage from '../pages/7.BoardPage.js';
import TaskPage from '../pages/8.TaskPage.js';
import CollaborationPage from '../pages/5.CollaborationPage.js';

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();
const boardPage = new BoardPage();
const taskPage = new TaskPage();
const collaborationPage = new CollaborationPage();

describe('Team Collaboration and API Validation', () => {

    let board;
    let task;
    let collaboration;

    beforeEach(() => {

        cy.fixture('board').then((boardData) => {
            board = boardData;
        });

        cy.fixture('task').then((taskData) => {
            task = taskData;
        });

        cy.fixture('collaboration').then((collaborationData) => {
            collaboration = collaborationData;
        });

        cy.session('taskhive-user', () => {

            loginPage.visit();

            cy.env(['email', 'password']).then(({ email, password }) => {
                loginPage.login(email, password);
            });

            cy.location('pathname', { timeout: 15000 })
                .should('equal', '/dashboard');

            dashboardPage.getDashboardHeading()
                .should('be.visible');

        }, {
            validate() {

                dashboardPage.visit();

                cy.location('pathname', { timeout: 15000 })
                    .should('equal', '/dashboard');

                dashboardPage.getDashboardHeading()
                    .should('be.visible');
            }
        });

        dashboardPage.visit();

        dashboardPage.getDashboardHeading()
            .should('be.visible');

        cy.then(() => {

            boardPage.openBoard(board.boardName);

            boardPage.getBoardHeading(board.boardName)
                .should('be.visible');

        });

    });

    // Helper method for creating test tasks

    function createCollaborationTask(title, assignee = task.assignee) {

        const newTask = {
            ...task,
            title: `${title} ${Date.now()}`,
            assignee
        };

        boardPage.clickCreateTask();

        taskPage.createTask(newTask);

        boardPage.verifyTaskStatus(
            newTask.title,
            newTask.status
        );

        return newTask;
    }

    // Test 1: Add a comment to a task

    it('Should add a comment to a task and display the author', () => {

        const newTask = createCollaborationTask(
            'Collaboration Comment'
        );

        const comment = `${collaboration.comment} ${Date.now()}`;

        boardPage.openTask(newTask.title);

        collaborationPage.addComment(comment);

        collaborationPage.verifyComment(comment);

        cy.contains('[role="dialog"]', collaboration.commentAuthor)
            .should('be.visible');

    });

    // Test 2: Filter tasks by assignee

    it('Should filter tasks by the selected assignee', () => {

        const assignedTask = createCollaborationTask(
            'Assigned Task',
            collaboration.assignee
        );

        const unassignedTask = createCollaborationTask(
            'Unassigned Task',
            'Unassigned'
        );

        collaborationPage.filterByAssignee(
            collaboration.assignee
        );

        boardPage.getTaskCard(assignedTask.title)
            .should('be.visible');

        boardPage.getTaskCard(unassignedTask.title)
            .should('not.exist');

    });

    // Test 3: Search tasks by keyword

    it('Should search for tasks using a keyword', () => {

        const keyword = `${collaboration.searchKeyword} ${Date.now()}`;

        const matchingTask = createCollaborationTask(keyword);

        const unrelatedTask = createCollaborationTask(
            'Payment Verification'
        );

        collaborationPage.searchForTask(keyword);

        boardPage.getTaskCard(matchingTask.title)
            .should('be.visible');

        boardPage.getTaskCard(unrelatedTask.title)
            .should('not.exist');

    });

    // Test 4: Validate task creation API

    it('Should validate the task creation API response', () => {

        cy.intercept('POST', '**/rest/v1/tasks*')
            .as('createTask');

        const newTask = createCollaborationTask(
            'API Validation Task'
        );

        cy.wait('@createTask').then(({ request, response }) => {

            expect(response.statusCode).to.equal(201);

            expect(request.body.title).to.equal(newTask.title);

        });

        boardPage.getTaskCard(newTask.title)
            .should('be.visible');

    });

});