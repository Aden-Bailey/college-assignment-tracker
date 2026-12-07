const assignmentValidator =
  typeof module !== "undefined" && module.exports
    ? require("./validators").validateAssignment
    : validateAssignment;

class AssignmentManager {
  constructor(storage = null) {
    this.storage = storage;
    this.storageKey = "collegeAssignments";
    this.assignments = [];
    this.nextId = 1;

    this.loadAssignments();
  }

  addAssignment(assignment) {
    if (!assignmentValidator(assignment)) {
      return false;
    }

    this.assignments.push({
      id: this.nextId++,
      course: assignment.course.trim(),
      title: assignment.title.trim(),
      dueDate: assignment.dueDate,
      completionStatus: false
    });

    this.saveAssignments();
    return true;
  }

  getAssignments() {
    return this.assignments.map(assignment => ({
      ...assignment
    }));
  }

  getSortedAssignments() {
    return this.getAssignments().sort((a, b) =>
      a.dueDate.localeCompare(b.dueDate)
    );
  }

  editAssignment(id, updatedAssignment) {
    const index = this.assignments.findIndex(
      assignment => assignment.id === id
    );

    if (index === -1 || !assignmentValidator(updatedAssignment)) {
      return false;
    }

    this.assignments[index] = {
      ...this.assignments[index],
      course: updatedAssignment.course.trim(),
      title: updatedAssignment.title.trim(),
      dueDate: updatedAssignment.dueDate
    };

    this.saveAssignments();
    return true;
  }

  setCompletionStatus(id, status) {
    const assignment = this.assignments.find(
      assignment => assignment.id === id
    );

    if (!assignment || typeof status !== "boolean") {
      return false;
    }

    assignment.completionStatus = status;

    this.saveAssignments();
    return true;
  }

  deleteAssignment(id) {
    const index = this.assignments.findIndex(
      assignment => assignment.id === id
    );

    if (index === -1) {
      return false;
    }

    this.assignments.splice(index, 1);

    this.saveAssignments();
    return true;
  }

  saveAssignments() {
    if (this.storage) {
      this.storage.setItem(
        this.storageKey,
        JSON.stringify(this.assignments)
      );
    }
  }

  loadAssignments() {
    if (!this.storage) {
      return;
    }

    const saved = this.storage.getItem(this.storageKey);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          this.assignments = parsed;
          this.nextId = Math.max(
            0,
            ...this.assignments.map(assignment => assignment.id)
          ) + 1;
        }
      } catch {
        this.assignments = [];
        this.nextId = 1;
      }
    }
  }
}

// Node.js and Jest support
if (typeof module !== "undefined" && module.exports) {
  module.exports = { AssignmentManager };
}