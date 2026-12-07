const {
  AssignmentManager
} = require("../src/assignmentManager");

describe("Assignment Manager Tests", () => {
  let manager;

  const validAssignment = {
    course: "CS445",
    title: "Testing Milestone",
    dueDate: "2026-12-08"
  };

  beforeEach(() => {
    manager = new AssignmentManager();
  });

  test("TC-01: Adds a valid assignment", () => {
    // Arrange
    const assignment = { ...validAssignment };

    // Act
    const result = manager.addAssignment(assignment);

    // Assert
    expect(result).toBe(true);
    expect(manager.getAssignments()).toHaveLength(1);
  });

  test("TC-02: Rejects an assignment with missing fields", () => {
    const assignment = {
      ...validAssignment,
      course: ""
    };

    expect(manager.addAssignment(assignment)).toBe(false);
    expect(manager.getAssignments()).toHaveLength(0);
  });

  test("TC-03: New assignments start as incomplete", () => {
    manager.addAssignment(validAssignment);

    expect(
      manager.getAssignments()[0].completionStatus
    ).toBe(false);
  });

  test("TC-04: Returns an empty list when no assignments exist", () => {
    expect(manager.getAssignments()).toEqual([]);
  });

  test("Retrieves saved assignment details", () => {
    manager.addAssignment(validAssignment);

    expect(manager.getAssignments()[0]).toMatchObject(
      validAssignment
    );
  });

  test("Retrieves multiple assignments", () => {
    manager.addAssignment(validAssignment);

    manager.addAssignment({
      ...validAssignment,
      title: "Final Presentation"
    });

    expect(manager.getAssignments()).toHaveLength(2);
  });

  test("Assigns unique IDs", () => {
    manager.addAssignment(validAssignment);
    manager.addAssignment(validAssignment);

    const assignments = manager.getAssignments();

    expect(assignments[0].id).not.toBe(assignments[1].id);
  });

  test("Sorts assignments by due date", () => {
    manager.addAssignment({
      ...validAssignment,
      dueDate: "2026-12-10"
    });

    manager.addAssignment({
      ...validAssignment,
      dueDate: "2026-12-04"
    });

    const assignments = manager.getSortedAssignments();

    expect(assignments[0].dueDate).toBe("2026-12-04");
    expect(assignments[1].dueDate).toBe("2026-12-10");
  });

  test("Edits an existing assignment", () => {
    manager.addAssignment(validAssignment);

    const id = manager.getAssignments()[0].id;

    const result = manager.editAssignment(id, {
      ...validAssignment,
      title: "Updated Assignment"
    });

    expect(result).toBe(true);
    expect(manager.getAssignments()[0].title)
      .toBe("Updated Assignment");
  });

  test("Rejects invalid assignment edits", () => {
    manager.addAssignment(validAssignment);

    const id = manager.getAssignments()[0].id;

    const result = manager.editAssignment(id, {
      ...validAssignment,
      title: ""
    });

    expect(result).toBe(false);
    expect(manager.getAssignments()[0].title)
      .toBe(validAssignment.title);
  });

  test("Rejects editing a nonexistent assignment", () => {
    expect(
      manager.editAssignment(999, validAssignment)
    ).toBe(false);
  });

  test("Marks an assignment complete", () => {
    manager.addAssignment(validAssignment);

    const id = manager.getAssignments()[0].id;

    expect(manager.setCompletionStatus(id, true)).toBe(true);
    expect(manager.getAssignments()[0].completionStatus)
      .toBe(true);
  });

  test("Marks an assignment incomplete", () => {
    manager.addAssignment(validAssignment);

    const id = manager.getAssignments()[0].id;

    manager.setCompletionStatus(id, true);
    manager.setCompletionStatus(id, false);

    expect(manager.getAssignments()[0].completionStatus)
      .toBe(false);
  });

  test("Rejects an invalid completion status", () => {
    manager.addAssignment(validAssignment);

    const id = manager.getAssignments()[0].id;

    expect(
      manager.setCompletionStatus(id, "complete")
    ).toBe(false);
  });

  test("Rejects status changes for nonexistent assignments", () => {
    expect(
      manager.setCompletionStatus(999, true)
    ).toBe(false);
  });

  test("Deletes an existing assignment", () => {
    manager.addAssignment(validAssignment);

    const id = manager.getAssignments()[0].id;

    expect(manager.deleteAssignment(id)).toBe(true);
    expect(manager.getAssignments()).toHaveLength(0);
  });

  test("Rejects deletion of a nonexistent assignment", () => {
    expect(manager.deleteAssignment(999)).toBe(false);
  });

  test("NFR-03: Invalid submission preserves saved assignments", () => {
    // Arrange
    manager.addAssignment(validAssignment);

    const before = JSON.parse(
      JSON.stringify(manager.getAssignments())
    );

    // Act
    const result = manager.addAssignment({
      ...validAssignment,
      course: ""
    });

    // Assert
    expect(result).toBe(false);
    expect(manager.getAssignments()).toEqual(before);
  });

  test("Saves and restores assignments using storage", () => {
    const data = {};

    const storage = {
      getItem: key => data[key] ?? null,
      setItem: (key, value) => {
        data[key] = value;
      }
    };

    const firstManager = new AssignmentManager(storage);
    firstManager.addAssignment(validAssignment);

    const secondManager = new AssignmentManager(storage);

    expect(secondManager.getAssignments())
      .toEqual(firstManager.getAssignments());
  });

  test("Handles corrupted storage data", () => {
    const storage = {
      getItem: () => "invalid JSON",
      setItem: jest.fn()
    };

    const storedManager = new AssignmentManager(storage);

    expect(storedManager.getAssignments()).toEqual([]);
  });
});