# College Assignment Tracker - Feature UC-1: Add Assignment

This specification was developed from the "From Story to Spec" worksheet for the College Assignment Tracker and updated to reflect the final implementation.

The specification has two layers:

- Behavior layer: AI-assisted and human-reviewed rules, examples, and acceptance criteria.
- Technical layer: AI-assisted implementation verified through automated and manual testing.

## Traceability

| Source | ID | Text |
|---|---|---|
| User Story | S1 | As a college student, I want to add assignments with a course name, assignment name, and due date so that I can organize and keep track of my coursework. |
| SRS | FR-01 | The system shall allow students to add an assignment with a course, name, due date, and completion status. |
| SRS | FR-02 | The system shall reject an assignment missing a required course, name, or due date and identify the missing field. |
| SRS | FR-03 | The system shall show a newly saved assignment in the assignment list. |
| Use Case | UC-1 | Add Assignment |

## Rules

- **R1.** Course, assignment name, and due date are required. A missing field blocks saving and displays an error identifying that field.
- **R2.** Due dates use YYYY-MM-DD and must represent a valid calendar date.
- **R3.** Fields containing only spaces are treated as empty and rejected.
- **R4.** Students may enter past due dates, including dates before today.

## Acceptance Criteria

| ID | Given | When | Then |
|---|---|---|---|
| AC1 | The assignment form contains valid information in every required field | The student clicks Add Assignment | The assignment is saved and appears in the assignment list |
| AC2 | The assignment name is empty | The student clicks Add Assignment | An error identifies the missing assignment name and nothing is saved |
| AC3 | The assignment name contains only spaces | The student clicks Add Assignment | The name is treated as empty and nothing is saved |
| AC4 | The due date is invalid | Validation is performed | The invalid date is rejected and nothing is saved |
| AC5 | All required fields are valid and the due date is in the past | The student clicks Add Assignment | The assignment is saved |

## Boundary Examples

| Input | Expected Result |
|---|---|
| Valid course, name, and date | Assignment saved |
| Empty assignment name | Rejected |
| One-character assignment name | Accepted |
| Whitespace-only assignment name | Rejected |
| Empty course name | Rejected |
| One-character course name | Accepted |
| 2026-12-31 | Accepted |
| 2026-13-01 | Rejected |
| 2026-02-30 | Rejected |
| 2028-02-29 | Accepted |
| Past due date | Accepted |

## Technical Interface

The following interfaces reflect the final implementation.

### Input Validation - src/validators.js

- `isRequiredFieldValid(value)`  
  Returns true when the value is a nonempty string containing more than whitespace.

- `isValidDueDate(date)`  
  Checks the YYYY-MM-DD format and verifies calendar-date validity.

- `getValidationErrors(assignment)`  
  Returns an object containing field-specific validation errors.

- `validateAssignment(assignment)`  
  Returns true when all required fields and the due date are valid.

### Assignment Management - src/assignmentManager.js

- `addAssignment(assignment)`  
  Validates and saves a new assignment.

- `getAssignments()`  
  Returns saved assignments.

- `getSortedAssignments()`  
  Returns assignments sorted by due date.

- `editAssignment(id, updatedAssignment)`  
  Validates and updates an existing assignment.

- `setCompletionStatus(id, status)`  
  Changes an assignment's completion status.

- `deleteAssignment(id)`  
  Removes an existing assignment.

- `saveAssignments()`  
  Saves assignment data to browser local storage when storage is configured.

- `loadAssignments()`  
  Restores previously saved assignment data.

### Data Structure

The implemented assignment object uses the following structure:

    {
      id: 1,
      course: "CS445",
      title: "Homework 1",
      dueDate: "2026-10-30",
      completionStatus: false
    }

Each new assignment receives a numerical identifier and is initially marked incomplete.

## User Interface

The application interface is implemented using:

- `index.html`: Assignment form and assignment list.
- `styles.css`: Application styling and responsive layout.
- `src/app.js`: Form handling, validation messages, assignment display, and user interactions.

The interface communicates with the assignment manager and validator rather than duplicating their logic.

## UC-2: View Assignments

The completed application also supports viewing saved assignments.

- Assignments display their course, name, due date, and completion status.
- Assignments are automatically sorted by due date.
- An empty-state message appears when no assignments exist.
- Saved assignments remain available after refreshing the application.

## Additional Implemented Features

- Edit existing assignments.
- Mark assignments complete or incomplete.
- Delete assignments with confirmation.
- Cancel editing or deletion.
- Display assignment statistics.
- Store assignment data locally in the browser.

## Test Traceability

| Requirement or Rule | Test Evidence |
|---|---|
| FR-01 | TC-01, TC-03 |
| FR-02 | TC-02, TC-05, TC-06, TC-07, TC-08, TC-09, TC-10 |
| FR-03 | Retrieves saved assignment details; manual browser testing |
| R1 | Required-field and field-specific error tests |
| R2 | Invalid date, date format, and leap-year tests |
| R3 | Whitespace-only input tests |
| R4 | Past due date acceptance test |
| UC-2 | Multiple-assignment, sorting, and empty-list tests; manual browser testing |
| NFR-02 | Validation errors do not expose assignment details |
| NFR-03 | Invalid submission preserves saved assignments |

## Final Testing Results

| Metric | Result |
|---|---|
| Test Suites | 2/2 Passed |
| Automated Tests | 39/39 Passed |
| Statement Coverage | 100% |
| Branch Coverage | 92.45% |
| Function Coverage | 100% |
| Line Coverage | 100% |

The browser interface was also manually tested for adding, viewing, sorting, editing, completing, deleting, validating, and retaining assignments.

## Non-Functional Verification

### NFR-02: Error Privacy

Validation errors identify invalid fields without exposing assignment names or course information.

Result: Pass.

### NFR-03: Data Reliability

Threshold: Zero existing assignments lost or modified following an invalid submission.

The automated test compares assignment data before and after an invalid submission.

Result: Zero existing assignments lost or modified in the tested scenario. Pass.

## Implementation Decisions

- Plain HTML, CSS, and JavaScript were selected to keep the application simple.
- Browser local storage was selected instead of an external database.
- The existing object-based validation interface was retained for compatibility with automated tests.
- Field-specific errors are displayed beneath the corresponding input fields.
- Assignments are sorted by due date.
- Duplicate assignments are permitted.
- Maximum input lengths have not been specified.

## Current Limitations

- No user authentication.
- No cloud storage or cross-device synchronization.
- No assignment filtering.
- Data is stored locally within the user's browser.

## AI Transparency

ChatGPT assisted with specification refinement, implementation, and test development.

The implementation was verified through 39 passing automated tests and manual browser testing. Technical interfaces were updated to reflect the actual source code.

Classification: A - AI-assisted, human verified.