
# TaskHive Bug and Technical Observation Report

## Project Information

- **Application:** TaskHive
- **Environment:** https://staging-app.usetaskhive.com
- **Reported by:** Iyabo Akinlalure
- **Role:** QA Automation Tester
- **Report Date:** 16 December 2026
- **Testing Tool:** Cypress 16.5.1
- **Browser:** Electron 150
- **Testing Type:** End-to-End Automation Testing

## Executive Summary

During the automation testing of TaskHive, several technical issues were observed across authentication, task management and session management.

Although all 23 implemented automated test cases passed during the final consolidated execution, the following observations require further investigation to determine their root causes and potential impact on the application.

## Issue Summary

| Issue ID | Issue Title | Suggested Severity | Status |
|---|---|---|---|
| TH-001 | React runtime exceptions | Medium | Requires investigation |
| TH-002 | Authentication-related API endpoints return HTTP 404 | Medium | Requires investigation |
| TH-003 | Task activity API returns HTTP 404 | Medium | Requires investigation |
| TH-004 | Email input becomes detached from the DOM during login | Medium | Intermittent |

Severity classifications are provisional and subject to further investigation.

---

## TH-001: React Runtime Exceptions During Application Interaction

**Module:** Authentication and Session Management

**Classification:** Application runtime observation

**Severity:** Medium (provisional)

**Reproducibility:** Intermittent

**Status:** Requires investigation

### Description

During automated interactions with the application, Cypress encountered minified React runtime exceptions that interrupted test execution.

### Steps to Reproduce

1. Launch the TaskHive staging application using Cypress.
2. Navigate to the login page.
3. Attempt to sign in using valid test credentials.
4. Observe the application exceptions during test execution.

### Expected Result

The application should render successfully and allow users to interact with its elements without generating unhandled React runtime exceptions.

### Actual Result

The following React runtime exceptions were observed during automation:

- Minified React error #418
- Minified React error #423
- Minified React error #329

These exceptions interrupted some automated test executions.

### Impact

The exceptions affected automation stability. Their impact on actual users has not been established.

### Workaround

Targeted exception handling was implemented in the Cypress support file for the specific observed errors.

This allowed test execution to continue but did not resolve the underlying application exceptions.

### Recommendation

Investigate the React rendering lifecycle, hydration behaviour and application initialisation process to identify the underlying cause.

### Evidence

React runtime exceptions observed in Cypress execution logs.

Screenshot evidence has not been attached.

---

## TH-002: Authentication-Related API Endpoints Return HTTP 404

**Module:** Authentication

**Classification:** Potential backend defect

**Severity:** Medium (provisional)

**Status:** Requires investigation

### Description

During authentication testing, two authentication-related API endpoints returned HTTP 404 responses despite successful user authentication.

### Steps to Reproduce

1. Navigate to the TaskHive staging login page.
2. Enter valid login credentials.
3. Click the Sign in button.
4. Monitor network requests during authentication.
5. Observe the responses from the authentication-related endpoints.

### Expected Result

Required authentication-related API endpoints should be available and return appropriate responses.

### Actual Result

The following endpoints returned HTTP 404 responses:

- login_attempt_status
- clear_failed_login

The primary authentication request returned HTTP 200, and the user successfully accessed the dashboard.

### Impact

No immediate login failure was observed as a result of these responses.

However, the intended functionality of these endpoints and the potential impact of their unavailability require further investigation.

### Recommendation

Verify whether the endpoints are correctly configured, deployed and required within the staging environment.

### Evidence

HTTP 404 responses observed in Cypress network request logs.

Screenshot evidence has not been attached.

---

## TH-003: Task Activity API Returns HTTP 404

**Module:** Board and Task Management

**Classification:** Potential backend defect

**Severity:** Medium (provisional)

**Status:** Requires investigation

### Description

During task creation and subsequent task inspection, the task activity API returned an HTTP 404 response.

### Steps to Reproduce

1. Sign in to the TaskHive staging application.
2. Navigate to an existing Kanban board.
3. Create a task with valid details.
4. Open the newly created task.
5. Monitor the network requests associated with the task.
6. Observe the response from the task activity endpoint.

### Expected Result

If the task activity endpoint is required by the application, it should return an appropriate successful response and make the relevant activity data available.

### Actual Result

The following API request returned HTTP 404:

GET /rest/v1/task_activity

The task was successfully created, displayed on the board and reopened.

### Impact

The core task creation functionality remained operational.

The potential impact on activity history and task auditing has not been independently verified.

### Recommendation

Investigate the availability and configuration of the task activity endpoint and confirm whether the endpoint is required in the staging environment.

### Evidence

HTTP 404 response observed in Cypress network request logs during task inspection.

Screenshot evidence has not been attached.

---

## TH-004: Email Input Becomes Detached From the DOM During Login

**Module:** Authentication and Session Management

**Classification:** Automation stability issue

**Severity:** Medium (provisional)

**Reproducibility:** Intermittent

**Status:** Passed on subsequent execution; root cause unresolved

### Description

During an initial consolidated test execution, Cypress encountered an error while attempting to enter an email address into the login form.

The email input became detached from the DOM while Cypress was interacting with it.

### Steps to Reproduce

1. Execute the complete Cypress automation suite.
2. Allow the team collaboration test suite to initialise an authenticated session.
3. Navigate to the login page.
4. Attempt to enter the registered test email address.
5. Observe the behaviour of the email input during execution.

### Expected Result

The email input should remain available and interactive while the login form is being completed.

The authenticated session should be established successfully, allowing the test suite to proceed.

### Actual Result

Cypress reported that the email input became detached from the DOM while executing the typing command.

The failure occurred within the beforeEach hook during authenticated session creation.

This resulted in:

- One failed test.
- Three skipped tests.

### Initial Execution Results

- Total tests: 23
- Passed: 19
- Failed: 1
- Skipped: 3

### Subsequent Execution Results

- Total tests: 23
- Passed: 23
- Failed: 0
- Skipped: 0

### Impact

The issue affected the reliability of the automated regression suite and prevented the remaining collaboration tests from executing during the initial run.

No corresponding manual login failure has been confirmed.

### Recommendation

Investigate application rendering behaviour during login and improve automation synchronisation to ensure that elements remain stable before interaction.

### Evidence

Cypress generated a failure screenshot during the initial consolidated execution.

The execution logs also recorded the failure and subsequent successful execution.

Screenshot attachment is pending.

---

## Defect and Observation Summary

| Classification | Count |
|---|---:|
| Application runtime observations | 1 |
| Potential backend defects | 2 |
| Automation stability issues | 1 |
| Total documented issues | 4 |
| Confirmed functional product defects | 0 |

## Final Test Execution Summary

| Test Suite | Total | Passed | Failed |
|---|---:|---:|---:|
| Authentication and Session Management | 8 | 8 | 0 |
| Board and Task Lifecycle | 11 | 11 | 0 |
| Team Collaboration and API Validation | 4 | 4 | 0 |
| Total | 23 | 23 | 0 |

**Final Pass Rate:** 100%

**Execution Duration:** 4 minutes and 29 seconds

## Conclusion

The TaskHive automation project successfully validated 23 implemented end-to-end test scenarios across authentication, board and task management, team collaboration and selected API operations.

The technical observations documented in this report provide opportunities to investigate application stability, backend endpoint availability and automation reliability.

Although all implemented test cases passed during the final execution, the observed issues should not be considered resolved solely because the subsequent execution was successful.

Further investigation and additional testing are recommended before confirming defect resolution.

---

**Prepared by:** Iyabo Akinlalure
**Date:** December 2026
