
# TaskHive Cypress Automation

## Project Overview

This project focuses on the end-to-end automation testing of TaskHive, a project management application designed to help teams manage boards, tasks and collaboration.

The automation framework was developed using Cypress, JavaScript, Page Object Model (POM) and Object-Oriented Programming (OOP) principles to ensure that the test scripts are organised, reusable, readable and maintainable.

This project was completed as part of the Cypress Automation Capstone at The QA School.

**Author:** Iyabo Akinlalure  
**Project:** Cypress Automation Capstone  
**Date:** December 2026  
**Test Environment:** TaskHive Staging Environment

## Tools and Technologies

- Cypress 16.5.1
- JavaScript
- Node.js v24.22.3
- Page Object Model (POM)
- Object-Oriented Programming (OOP)
- Visual Studio Code
- Git and GitHub
- JSON fixtures
- Cypress environment variables
- Cypress API interception
- Cypress Spec Reporter

## Project Objectives

- Automate critical user journeys within TaskHive.
- Validate positive and negative user scenarios.
- Verify data persistence after page reloads.
- Validate key API requests and responses.
- Develop reusable and maintainable automation scripts.
- Identify and document application defects and technical observations.

## Test Coverage

### Flow 1: Authentication and Session Management

- Navigate to the signup page.
- Register a new user and verify the email verification prompt.
- Sign in with valid credentials.
- Reject an incorrect password.
- Reject an unregistered email address.
- Display confirmation after requesting a password reset.
- Maintain the user session after reloading the page.
- Sign out and prevent access to a protected page.

### Flow 2: Board and Task Lifecycle

- Create a new Kanban board.
- Verify the three status columns on an empty Kanban board.
- Create a task with a title, description, assignee, due date and priority.
- Prevent task creation without a title.
- Verify that the application handles long task titles.
- Move a task from To Do to In Progress.
- Move a task from In Progress to Done.
- Edit task details successfully.
- Verify updated task details after reloading the page.
- Verify updated task status after reloading the page.
- Delete a task and confirm that it no longer appears on the board.

### Flow 3: Team Collaboration and API Validation

- Add a comment to a task and verify the author's visibility.
- Filter tasks by the selected assignee.
- Search for tasks using a keyword.
- Validate the task creation API request and response.

## Automation Framework

The Page Object Model design pattern was implemented to separate page selectors and reusable actions from the test scripts.

Object-Oriented Programming was implemented through JavaScript classes, methods and object instances.

The framework also incorporates:

- Reusable page objects and methods.
- Fixtures for test data management.
- Environment variables for sensitive credentials.
- Session management using cy.session().
- Network request interception using cy.intercept().
- Dynamic test data generation using Date.now().
- Element-based and network-based synchronisation.
- Meaningful assertions to validate expected outcomes.
- Descriptive test names for readability.

## Project Structure

```text
taskhive-cypress-automation/
│
├── cypress/
│   ├── e2e/
│   │   ├── authentication.cy.js
│   │   ├── board-task.cy.js
│   │   └── team-collaboration.cy.js
│   │
│   ├── fixtures/
│   │   ├── user.json
│   │   ├── board.json
│   │   ├── task.json
│   │   └── collaboration.json
│   │
│   ├── pages/
│   │   └── Page Object classes
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── .gitignore
├── cypress.config.js
├── cypress.env.json
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### Prerequisites

Ensure that the following are installed:

- Node.js
- npm
- Git
- Visual Studio Code

### Install Dependencies

Clone or download the repository, navigate to the project directory and run:

```bash
npm ci
```

### Configure Environment Variables

Create a `cypress.env.json` file in the project root and provide valid staging test account credentials.

```json
{
  "email": "your-test-email@example.com",
  "password": "your-test-password",
  "signupEmail": "your-signup-email@example.com",
  "signupPassword": "your-signup-password"
}
```

Use a verified staging account and a test inbox that supports unique plus-addressed email addresses for registration.

The `cypress.env.json` file must be excluded from GitHub using `.gitignore` to protect sensitive credentials.

### Configure the Test Environment

Ensure that the base URL in `cypress.config.js` is configured as:

```javascript
### Configure the Test Environment

Ensure that the baseUrl in cypress.config.js is configured with the authorised TaskHive staging environment URL before executing the tests.
```

Create a dedicated Kanban board named `QA Automation Board` before executing the board, task and collaboration test suites.

Ensure that the test account has permission to create boards and tasks. Update the board, task and collaboration fixtures to match the available test board, assignee and comment author.

The current calendar selector targets December 2026. Update the calendar selector and date fixtures when running the tests in a different month.

## Running the Tests

### Open Cypress Test Runner

```bash
npx cypress open
```

### Execute All Tests in Headless Mode

```bash
npx cypress run
```

### Execute Authentication Tests

```bash
npx cypress run --spec "cypress/e2e/authentication.cy.js"
```

### Execute Board and Task Tests

```bash
npx cypress run --spec "cypress/e2e/board-task.cy.js"
```

### Execute Team Collaboration Tests

```bash
npx cypress run --spec "cypress/e2e/team-collaboration.cy.js"
```

### Save Test Execution Results Using PowerShell

```powershell
npx cypress run --reporter spec | Tee-Object -FilePath test-results.txt
```

## Final Test Execution Results

| Test Suite | Total | Passed | Failed | Duration |
|---|---:|---:|---:|---:|
| Authentication and Session Management | 8 | 8 | 0 | 34s |
| Board and Task Lifecycle | 11 | 11 | 0 | 2m 49s |
| Team Collaboration and API Validation | 4 | 4 | 0 | 1m 6s |
| **Total** | **23** | **23** | **0** | **4m 29s** |

### Execution Summary

- Total automated test cases: 23
- Passed: 23
- Failed: 0
- Pending: 0
- Skipped: 0
- Pass rate: 100%
- Total execution duration: 4 minutes and 29 seconds
- Browser: Electron 150 (Headless)
- Cypress version: 16.5.1

All 23 implemented automated test cases passed successfully during the final consolidated execution.

## API Validation

Cypress network interception was implemented using cy.intercept() to monitor and validate selected API requests and responses.

The following API operations were validated:

- Board creation: HTTP 200 response.
- Task creation: HTTP 201 response.
- Task creation request payload: verification of the submitted task title.

The corresponding user interface was also validated to confirm that the created boards and tasks were displayed successfully.

## Challenges Encountered and Solutions

### Dynamic Elements and Selectors

Some application elements did not have dedicated automation-friendly data attributes.

This was addressed by using available IDs, accessibility attributes, element roles, visible text and scoped selectors.

### Session Management

Reusable authenticated sessions were implemented using cy.session() to reduce repeated login operations across test cases.

Session validation was also implemented to confirm that the authenticated session remained valid.

### Intermittent Login Failure

During an earlier consolidated execution, the email input became detached from the DOM while Cypress was attempting to interact with it.

This resulted in 19 passed tests, one failed test and three skipped tests.

A subsequent consolidated execution resulted in all 23 tests passing successfully. However, the underlying cause of the intermittent failure has not been conclusively resolved.

### React Runtime Exceptions

React runtime exceptions were encountered during automation.

Targeted exception handling was implemented for the observed errors to allow testing to continue. These exceptions remain technical observations requiring further investigation.

### Test Data Management

Dynamic timestamps were used to generate unique board names, task titles, comments and registration email addresses, reducing conflicts between test executions.

Automated test data cleanup has not yet been implemented.

### HTML Report Generation

Due to certificate-related challenges encountered when installing additional reporting packages, the Cypress built-in Spec Reporter was used.

A standalone HTML report was generated from the actual Cypress execution results.

## Project Deliverables

- Cypress automation test suite.
- Comprehensive test plan.
- HTML test execution report.
- Bug and technical observation documentation.
- GitHub repository.
- Project demonstration slides.
- README documentation.

## Known Limitations and Future Improvements

Although all 23 implemented automated test cases passed, some requirements remain outstanding.

Future improvements include:

- Automating complete email verification and workspace onboarding.
- Verifying redirection from protected board URLs after logout.
- Automating teammate invitations and pending invitation validation.
- Validating comment timestamps and their association with the correct author.
- Automating role-based access and permission validation.
- Validating task reassignment to a different user.
- Strengthening negative login error-message assertions.
- Expanding API validation to include task update and deletion requests.
- Implementing automated test data cleanup.
- Improving dynamic calendar date selection.
- Investigating intermittent login failures and React runtime exceptions.
- Verifying test independence through isolated and randomised execution.
- Automating free-tier subscription limits.
- Implementing continuous integration using GitHub Actions.
- Expanding cross-browser testing.

Outstanding mandatory scope items remain subject to tutor review.

## Test Data and Security

All testing was conducted against the TaskHive staging environment.

Sensitive credentials were managed using environment variables and must not be committed to the repository.

Test data should be cleaned up after execution where appropriate. Only automation-generated data should be removed, while retaining the dedicated QA Automation Board required by the test suites.

## Conclusion

This project demonstrates the practical application of Cypress end-to-end automation, JavaScript, Page Object Model, Object-Oriented Programming, session management, API interception and structured test data management.

The final execution achieved a 100% pass rate across 23 implemented automated test cases covering authentication, board and task lifecycle, and team collaboration.

The project also provided practical experience in debugging, regression testing, handling dynamic application elements, identifying automation stability issues and developing maintainable test automation scripts.

## Author

**Iyabo Akinlalure**

Quality Assurance Specialist | Manual Testing | Cypress Automation
