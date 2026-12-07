# Development Process

## Process Model

The College Assignment Tracker project uses Scrum as its Agile development process. Scrum allows the project to be developed incrementally by organizing features into a prioritized product backlog and completing selected work during sprints.

This project was completed individually.

## Scrum Board

The project is managed using GitHub Projects.

[College Assignment Tracker - Scrum Board](https://github.com/users/Aden-Bailey/projects/2)

The board contains three workflow stages:

- Backlog
- In Progress
- Done

## Sprint 1

**Sprint Length:** 2 weeks (September 25 - October 8)

**Sprint Goal:** Develop the core functionality of the College Assignment Tracker so a student can create, manage, and track assignments.

### Sprint 1 Backlog

1. Add assignments
2. Enter assignment due dates
3. Edit assignments
4. Delete assignments
5. Mark assignments as completed

The remaining product backlog items were considered during later development.

## Development Phases

### Phase 1 - Requirements

- Identified the project purpose and intended users.
- Developed functional and non-functional requirements.
- Created use cases and acceptance criteria.
- Completed the Software Requirements Specification.

### Phase 2 - System Modeling and Design

- Created system models to represent application behavior.
- Compared human-developed and AI-assisted models.
- Selected a layered architecture.
- Separated the user interface, application logic, validation, and data storage.

### Phase 3 - Specification Development

- Converted the Add Assignment user story into a detailed specification.
- Defined validation rules and boundary examples.
- Developed Given/When/Then acceptance criteria.
- Connected requirements to implementation and testing.

### Phase 4 - Initial Implementation

- Implemented assignment validation.
- Created the assignment manager.
- Added automated Jest tests.
- Verified that invalid assignments were rejected.
- Verified that new assignments were initially incomplete.

### Phase 5 - Final Implementation

- Created the HTML and CSS interface.
- Connected the interface to the existing JavaScript modules.
- Added calendar-date validation and field-specific errors.
- Implemented assignment editing, sorting, deletion, and completion status changes.
- Added browser local storage.
- Added dashboard statistics.
- Implemented delete confirmation.

### Phase 6 - Final Testing

- Expanded automated testing from 17 to 39 tests.
- Tested valid, invalid, and boundary inputs.
- Tested assignment management operations.
- Verified that invalid submissions preserved existing assignments.
- Manually tested the browser interface.
- Verified that assignments remained available after refreshing the browser.

## Final Testing Results

| Metric | Result |
|---|---|
| Test Suites | 2/2 Passed |
| Automated Tests | 39/39 Passed |
| Statement Coverage | 100% |
| Branch Coverage | 92.45% |
| Function Coverage | 100% |
| Line Coverage | 100% |

Automated coverage applies to the validation and assignment management modules. Browser functionality was verified through manual testing.

## AI Transparency

ChatGPT was used throughout the project to assist with requirements, system modeling, specifications, implementation, and testing.

| Activity | AI Contribution | Human Verification | Classification |
|---|---|---|---|
| Project selection | Assisted with brainstorming | Selected the project | A |
| Requirements | Assisted with drafting and refinement | Reviewed requirements | A |
| System modeling | Generated alternative models | Compared and reviewed models | A |
| Specification | Assisted with rules and acceptance criteria | Reviewed specification | A |
| Implementation | Generated and revised application code | Ran and tested the application | A |
| Automated testing | Assisted with Jest test development | Executed tests and reviewed results | A |
| Manual testing | Suggested testing scenarios | Performed browser testing | A |
| Documentation | Assisted with documentation updates | Reviewed project documentation | A |

### Classification Key

- H: Human-led
- A: AI-assisted and human verified
- X: AI-generated and not verified

## AI Mistake Identified

During testing, multiple boundary tests were assigned the same test case identifier, TC-05. This created a mismatch between the test documentation and automated tests.

The identifiers were corrected so that the empty-course boundary test uses TC-05 and the one-character course boundary test uses TC-06.

This demonstrated the importance of reviewing AI-generated tests and maintaining accurate requirement traceability.

## Human Responsibilities

The following activities remained the responsibility of the developer:

- Selecting the project scope.
- Making final design decisions.
- Reviewing AI-generated content.
- Running automated tests.
- Performing manual browser testing.
- Verifying application functionality.
- Managing the GitHub repository.

## Current Limitations

The application stores assignment data locally in the browser. User authentication, cloud storage, and cross-device synchronization are not implemented.

These features could be considered during future development.

## Final Project Status

The College Assignment Tracker has been implemented and tested. The application supports the core assignment management features and is ready for final demonstration.