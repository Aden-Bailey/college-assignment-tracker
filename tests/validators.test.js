const {
  validateAssignment,
  getValidationErrors
} = require("../src/validators");

describe("Assignment Validation Tests", () => {
  const validAssignment = {
    course: "CS445",
    title: "Testing Milestone",
    dueDate: "2026-12-08"
  };

  test("Accepts an assignment with all required fields", () => {
    // Arrange
    const assignment = { ...validAssignment };

    // Act
    const result = validateAssignment(assignment);

    // Assert
    expect(result).toBe(true);
  });

  test("Rejects an assignment with a missing course", () => {
    const { course, ...assignment } = validAssignment;

    expect(validateAssignment(assignment)).toBe(false);
  });

  test("TC-07: Rejects an assignment with a missing title", () => {
    const { title, ...assignment } = validAssignment;

    expect(validateAssignment(assignment)).toBe(false);
  });

  test("TC-08: Rejects an assignment with a missing due date", () => {
    const { dueDate, ...assignment } = validAssignment;

    expect(validateAssignment(assignment)).toBe(false);
  });

  test("TC-09: Rejects whitespace-only title", () => {
    const assignment = {
      ...validAssignment,
      title: "   "
    };

    expect(validateAssignment(assignment)).toBe(false);
  });

  test("Rejects null assignment input", () => {
    expect(validateAssignment(null)).toBe(false);
  });

  test("TC-10: Rejects a non-string due date", () => {
    const assignment = {
      ...validAssignment,
      dueDate: 20261208
    };

    expect(validateAssignment(assignment)).toBe(false);
  });

  test.each([
    ["TC-05: Empty course", "", false],
    ["Whitespace-only course", "   ", false],
    ["TC-06: One-character course", "A", true],
    ["Two-character course", "AB", true]
  ])("%s", (description, course, expected) => {
    // Arrange
    const assignment = {
      ...validAssignment,
      course
    };

    // Act
    const result = validateAssignment(assignment);

    // Assert
    expect(result).toBe(expected);
  });

  test("Rejects an impossible calendar date", () => {
    const assignment = {
      ...validAssignment,
      dueDate: "2026-02-30"
    };

    expect(validateAssignment(assignment)).toBe(false);
  });

  test("Rejects an incorrect date format", () => {
    const assignment = {
      ...validAssignment,
      dueDate: "12/08/2026"
    };

    expect(validateAssignment(assignment)).toBe(false);
  });

  test("Accepts a valid leap-year date", () => {
    const assignment = {
      ...validAssignment,
      dueDate: "2028-02-29"
    };

    expect(validateAssignment(assignment)).toBe(true);
  });

  test("Rejects an invalid leap-year date", () => {
    const assignment = {
      ...validAssignment,
      dueDate: "2026-02-29"
    };

    expect(validateAssignment(assignment)).toBe(false);
  });

  test("Accepts a past due date", () => {
    const assignment = {
      ...validAssignment,
      dueDate: "2020-01-01"
    };

    expect(validateAssignment(assignment)).toBe(true);
  });

  test("Returns field-specific validation errors", () => {
    const assignment = {
      course: "",
      title: "",
      dueDate: ""
    };

    expect(getValidationErrors(assignment)).toEqual({
      course: "Course is required.",
      title: "Assignment name is required.",
      dueDate: "Due date is required."
    });
  });

  test("Returns no errors for a valid assignment", () => {
    expect(getValidationErrors(validAssignment)).toEqual({});
  });

  test("NFR-02: Validation errors do not expose assignment details", () => {
    const assignment = {
      course: "Private Course",
      title: "Private Assignment",
      dueDate: ""
    };

    const errors = JSON.stringify(
      getValidationErrors(assignment)
    );

    expect(errors).not.toContain("Private Course");
    expect(errors).not.toContain("Private Assignment");
  });
});