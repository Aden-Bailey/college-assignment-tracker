function isRequiredFieldValid(value) {
  return typeof value === "string" && value.trim() !== "";
}

function isValidDueDate(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsedDate = new Date(date + "T00:00:00Z");

  return !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date;
}

function getValidationErrors(assignment) {
  const errors = {};

  if (!assignment || typeof assignment !== "object") {
    return { assignment: "Invalid assignment." };
  }

  const { course, title, dueDate } = assignment;

  if (!isRequiredFieldValid(course)) {
    errors.course = "Course is required.";
  }

  if (!isRequiredFieldValid(title)) {
    errors.title = "Assignment name is required.";
  }

  if (!isRequiredFieldValid(dueDate)) {
    errors.dueDate = "Due date is required.";
  } else if (!isValidDueDate(dueDate)) {
    errors.dueDate = "Enter a valid due date.";
  }

  return errors;
}

function validateAssignment(assignment) {
  return Object.keys(getValidationErrors(assignment)).length === 0;
}

// Node.js and Jest support
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    validateAssignment,
    isRequiredFieldValid,
    isValidDueDate,
    getValidationErrors
  };
}