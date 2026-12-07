# College Assignment Tracker

## Team Member
Aden Bailey

## Project Abstract
College Assignment Tracker is a web application designed to help college students organize and track their school assignments. Users can add assignments with a course name, assignment name, and due date. They can also view, edit, delete, and change the completion status of their assignments.

The goal of this project is to provide a simple and useful application that makes it easier for students to manage their coursework.

## Features

- Add new assignments
- View all saved assignments
- Automatically sort assignments by due date
- Edit existing assignments
- Mark assignments as complete or incomplete
- Delete assignments with confirmation
- Validate required fields and calendar dates
- Display field-specific error messages
- Save assignments using browser local storage
- Display assignment completion statistics
- Responsive user interface

## Technologies Used

- HTML
- CSS
- JavaScript
- Browser Local Storage
- Node.js
- Jest
- Git and GitHub

## Project Structure

    college-assignment-tracker/
    ├── docs/
    ├── src/
    │   ├── app.js
    │   ├── assignmentManager.js
    │   └── validators.js
    ├── tests/
    │   ├── assignmentManager.test.js
    │   └── validators.test.js
    ├── index.html
    ├── styles.css
    ├── package.json
    ├── package-lock.json
    ├── README.md
    ├── PROCESS.md
    └── spec.md

## Installation and Setup

Clone the repository:

    git clone https://github.com/Aden-Bailey/college-assignment-tracker.git

Navigate to the project directory:

    cd college-assignment-tracker

Install dependencies:

    npm install

Start the application:

    npx --yes http-server . -p 8080 -c-1

Open the following address in a web browser:

    http://localhost:8080

## Using the Application

1. Enter the course name, assignment name, and due date.
2. Click Add Assignment.
3. View saved assignments in the assignment list.
4. Use the available buttons to edit, complete, or delete assignments.
5. Assignments are automatically saved in browser local storage.

## Automated Testing

Run the automated Jest tests:

    npm test

Generate a code coverage report:

    npx jest --coverage

### Final Testing Results

| Metric | Result |
|---|---|
| Test Suites | 2/2 Passed |
| Automated Tests | 39/39 Passed |
| Statement Coverage | 100% |
| Branch Coverage | 92.45% |
| Function Coverage | 100% |
| Line Coverage | 100% |

Coverage results apply to the assignment manager and validation modules. The browser interface was tested manually.

## Architecture

The application uses a layered architecture that separates the user interface, application logic, validation, and data storage.

- Presentation: HTML, CSS, and app.js
- Application Logic: assignmentManager.js
- Input Validation: validators.js
- Data Storage: Browser Local Storage

## Security and Reliability

- Required fields are validated before saving.
- Invalid calendar dates are rejected.
- Validation errors do not expose assignment details.
- Invalid submissions do not modify existing assignments.
- User-provided text is displayed using textContent.
- Assignment deletion requires confirmation.

## Current Limitations

- Assignment data is stored locally in the user's browser.
- Data is not synchronized between devices.
- User accounts and cloud storage are not implemented.

## AI Transparency

ChatGPT was used to assist with requirements refinement, system modeling, specification development, implementation, and testing.

All AI-assisted implementation and tests were reviewed and verified through automated Jest tests and manual browser testing.

## Course

CS445 - Software Engineering

Fall 2026