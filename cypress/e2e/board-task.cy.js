
import LoginPage from '../pages/2.LoginPage';
import DashboardPage from '../pages/4.DashboardPage';
import BoardPage from '../pages/7.BoardPage';
import TaskPage from '../pages/8.TaskPage';

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();
const boardPage = new BoardPage();
const taskPage = new TaskPage();

describe('Board and Task Lifecycle', () => {

    let board;
    let task;


    beforeEach(() => {

      cy.fixture('board.json').then((boardData) => {
    board = boardData;
    cy.log(`Test board: ${board.boardName}`);
});

        cy.fixture('task').then((taskData) => {
            task = taskData;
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

        },

        {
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

    });

    // Helper functions

    function openTestBoard() {

        boardPage.openBoard(board.boardName);

        boardPage.getBoardHeading(board.boardName)
            .should('be.visible');
    }

    function createTestTask() {

        const newTask = {
            ...task,
            title: `${task.title} ${Date.now()}`
        };

        openTestBoard();

        boardPage.clickCreateTask();

        taskPage.createTask(newTask);

        boardPage.verifyTaskStatus(
            newTask.title,
            newTask.status
        );

        return newTask;
    }



    it('Should create a new Kanban board', () => {

        const boardName = `QA Board ${Date.now()}`;

        boardPage.createBoard(
            boardName,
            board.boardType
        );

        boardPage.getBoardHeading(boardName)
            .should('be.visible');

        boardPage.getBoardLink(boardName)
            .should('be.visible');

    });

    it('Should display all three status columns on an empty Kanban board', () => {

        const boardName = `Empty Board ${Date.now()}`;

        boardPage.createBoard(
            boardName,
            board.boardType
        );

        boardPage.getBoardHeading(boardName)
            .should('be.visible');

        boardPage.getStatusColumn('To Do')
            .should('be.visible')
            .and('contain.text', 'Drag a task here');

        boardPage.getStatusColumn('In Progress')
            .should('be.visible')
            .and('contain.text', 'Drag a task here');

        boardPage.getStatusColumn('Done')
            .should('be.visible')
            .and('contain.text', 'Drag a task here');

        cy.get('[draggable="true"]')
            .should('not.exist');

    });
    // Task creation

    it('Should create a task with title, description, assignee, due date and priority', () => {

        const newTask = createTestTask();

        boardPage.getTaskCard(newTask.title)
            .should('be.visible')
            .and('contain.text', newTask.title);

        boardPage.openTask(newTask.title);

        taskPage.verifyTaskDetails(newTask);

    });

    // Negative and edge case testing

    it('Should prevent task creation without a title', () => {

        openTestBoard();

        boardPage.clickCreateTask();

        taskPage.enterDescription(task.description);

        taskPage.selectAssignee(task.assignee);

        taskPage.selectPriority(task.priority);

        taskPage.selectStatus(task.status);

        taskPage.selectDueDate(task.dueDay);

        taskPage.getTaskTitleInput()
            .should('have.value', '');

        taskPage.clickCreateTask();

        taskPage.getTaskTitleInput()
            .should('be.visible')
            .and('have.value', '');

        taskPage.getCreateTaskButton()
            .should('be.visible');

        cy.contains(/title.*required|required.*title/i)
            .should('be.visible');

    });

    it('Should handle a very long task title gracefully', () => {

        const longTask = {
            ...task,
            title: `${Date.now()} ${task.longTitle}`
        };

        openTestBoard();

        boardPage.clickCreateTask();

        taskPage.fillTaskDetails(longTask);

        taskPage.getTaskTitleInput()
            .should('have.value', longTask.title);

        taskPage.clickCreateTask();

        boardPage.verifyTaskStatus(
            longTask.title,
            longTask.status
        );

        boardPage.openTask(longTask.title);

        taskPage.getTaskTitleInput()
            .should('have.value', longTask.title);

    });

    // Task status management

    it('Should move a task from To Do to In Progress', () => {

        const newTask = createTestTask();

        boardPage.verifyTaskStatus(
            newTask.title,
            'To Do'
        );

        boardPage.openTask(newTask.title);

        taskPage.changeTaskStatus('In Progress');

        boardPage.verifyTaskStatus(
            newTask.title,
            'In Progress'
        );

        boardPage.getStatusColumn('To Do')
            .should('not.contain.text', newTask.title);

    });

    it('Should move a task from In Progress to Done', () => {

        const newTask = createTestTask();

        boardPage.openTask(newTask.title);

        taskPage.changeTaskStatus('In Progress');

        boardPage.verifyTaskStatus(
            newTask.title,
            'In Progress'
        );

        boardPage.openTask(newTask.title);

        taskPage.changeTaskStatus('Done');

        boardPage.verifyTaskStatus(
            newTask.title,
            'Done'
        );

        boardPage.getStatusColumn('In Progress')
            .should('not.contain.text', newTask.title);

    });

    // Task editing

    it('Should edit all task details successfully', () => {

        const newTask = createTestTask();

        const updatedTask = {
            ...task.updatedTask,
            title: `${task.updatedTask.title} ${Date.now()}`
        };

        boardPage.openTask(newTask.title);

        taskPage.updateTask(updatedTask);

        boardPage.verifyTaskStatus(
            updatedTask.title,
            updatedTask.status
        );

        boardPage.getTaskCard(newTask.title)
            .should('not.exist');

        boardPage.openTask(updatedTask.title);

        taskPage.verifyTaskDetails(updatedTask);

    });

    // Data persistence

    it('Should persist all updated task details after reloading the page', () => {

        const newTask = createTestTask();

        const updatedTask = {
            ...task.updatedTask,
            title: `${task.updatedTask.title} ${Date.now()}`
        };

        boardPage.openTask(newTask.title);

        taskPage.updateTask(updatedTask);

        boardPage.verifyTaskStatus(
            updatedTask.title,
            updatedTask.status
        );

        cy.reload();

        boardPage.getBoardHeading(board.boardName)
            .should('be.visible');

        boardPage.verifyTaskStatus(
            updatedTask.title,
            updatedTask.status
        );

        boardPage.openTask(updatedTask.title);

        taskPage.verifyTaskDetails(updatedTask);

    });

    it('Should persist the updated task status after reloading the page', () => {

        const newTask = createTestTask();

        boardPage.openTask(newTask.title);

        taskPage.changeTaskStatus('In Progress');

        boardPage.verifyTaskStatus(
            newTask.title,
            'In Progress'
        );

        boardPage.openTask(newTask.title);

        taskPage.changeTaskStatus('Done');

        boardPage.verifyTaskStatus(
            newTask.title,
            'Done'
        );

        cy.reload();

        boardPage.verifyTaskStatus(
            newTask.title,
            'Done'
        );

        boardPage.getStatusColumn('To Do')
            .should('not.contain.text', newTask.title);

        boardPage.getStatusColumn('In Progress')
            .should('not.contain.text', newTask.title);

    });

    // Task deletion

    it('Should delete a task and confirm it no longer appears on the board', () => {

        const newTask = createTestTask();

        boardPage.getTaskCard(newTask.title)
            .should('be.visible');

        boardPage.openTask(newTask.title);

        taskPage.deleteTask();

        boardPage.getTaskCard(newTask.title)
            .should('not.exist');

        cy.reload();

        boardPage.getBoardHeading(board.boardName)
            .should('be.visible');

        boardPage.getTaskCard(newTask.title)
            .should('not.exist');

    });

});
