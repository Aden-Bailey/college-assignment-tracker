// Initialize assignment manager with local storage
const manager = new AssignmentManager(window.localStorage);

// Form elements
const form = document.getElementById("assignment-form");
const courseInput = document.getElementById("course");
const titleInput = document.getElementById("title");
const dueDateInput = document.getElementById("due-date");
const formHeading = document.getElementById("form-heading");
const submitButton = document.getElementById("submit-button");
const cancelEditButton = document.getElementById("cancel-edit");
const formMessage = document.getElementById("form-message");

// Assignment list elements
const assignmentList = document.getElementById("assignment-list");
const emptyMessage = document.getElementById("empty-message");

// Dashboard elements
const totalCount = document.getElementById("total-count");
const incompleteCount = document.getElementById("incomplete-count");
const completedCount = document.getElementById("completed-count");

// Delete confirmation elements
const deleteDialog = document.getElementById("delete-dialog");
const confirmDeleteButton = document.getElementById("confirm-delete");
const cancelDeleteButton = document.getElementById("cancel-delete");

let editingId = null;
let deletingId = null;

// Clear validation errors
function clearErrors() {
  document.querySelectorAll(".error").forEach(element => {
    element.textContent = "";
  });

  document.querySelectorAll("input").forEach(input => {
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
  });
}

// Display field-specific validation errors
function showErrors(errors) {
  const fields = {
    course: courseInput,
    title: titleInput,
    dueDate: dueDateInput
  };

  Object.entries(errors).forEach(([field, message]) => {
    const input = fields[field];

    if (input) {
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");

      document.getElementById(
        input.id + "-error"
      ).textContent = message;
    }
  });
}

// Display success or error messages
function showMessage(message, success = true) {
  formMessage.textContent = message;
  formMessage.className = success
    ? "success-message"
    : "error-message";
}

// Reset assignment form
function resetForm() {
  form.reset();
  clearErrors();

  editingId = null;
  formHeading.textContent = "Add Assignment";
  submitButton.textContent = "Add Assignment";
  cancelEditButton.hidden = true;
}

// Format dates for display
function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric"
    }
  );
}

// Update dashboard statistics
function updateDashboard() {
  const assignments = manager.getAssignments();

  const completed = assignments.filter(
    assignment => assignment.completionStatus
  ).length;

  totalCount.textContent = assignments.length;
  completedCount.textContent = completed;
  incompleteCount.textContent = assignments.length - completed;
}

// Create assignment action buttons
function createButton(text, className, action) {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = text;
  button.className = "btn btn-small " + className;
  button.addEventListener("click", action);

  return button;
}

// Display assignments sorted by due date
function renderAssignments() {
  const assignments = manager.getSortedAssignments();

  assignmentList.replaceChildren();
  emptyMessage.hidden = assignments.length > 0;

  assignments.forEach(assignment => {
    const card = document.createElement("div");
    card.className = "assignment-card";

    if (assignment.completionStatus) {
      card.classList.add("completed");
    }

    const info = document.createElement("div");
    info.className = "assignment-info";

    const title = document.createElement("h3");
    title.textContent = assignment.title;

    const details = document.createElement("p");
    details.textContent =
      assignment.course + " | Due: " +
      formatDate(assignment.dueDate);

    const status = document.createElement("span");

    status.className = assignment.completionStatus
      ? "status status-completed"
      : "status status-incomplete";

    status.textContent = assignment.completionStatus
      ? "Completed"
      : "Incomplete";

    info.append(title, details, status);

    const actions = document.createElement("div");
    actions.className = "assignment-actions";

    const completeButton = createButton(
      assignment.completionStatus
        ? "Mark Incomplete"
        : "Mark Complete",
      "btn-success",
      () => {
        manager.setCompletionStatus(
          assignment.id,
          !assignment.completionStatus
        );

        renderAssignments();
        showMessage("Assignment status updated.");
      }
    );

    const editButton = createButton(
      "Edit",
      "btn-secondary",
      () => startEdit(assignment)
    );

    const deleteButton = createButton(
      "Delete",
      "btn-danger",
      () => {
        deletingId = assignment.id;
        deleteDialog.showModal();
      }
    );

    actions.append(
      completeButton,
      editButton,
      deleteButton
    );

    card.append(info, actions);
    assignmentList.appendChild(card);
  });

  updateDashboard();
}

// UC-1: Add or edit assignment
form.addEventListener("submit", event => {
  event.preventDefault();
  clearErrors();
  showMessage("");

  const assignment = {
    course: courseInput.value.trim(),
    title: titleInput.value.trim(),
    dueDate: dueDateInput.value
  };

  const errors = getValidationErrors(assignment);

  if (Object.keys(errors).length > 0) {
    showErrors(errors);
    showMessage("Please correct the highlighted fields.", false);
    return;
  }

  const isEditing = editingId !== null;

  const success = isEditing
    ? manager.editAssignment(editingId, assignment)
    : manager.addAssignment(assignment);

  if (!success) {
    showMessage("Unable to save assignment.", false);
    return;
  }

  resetForm();
  renderAssignments();

  showMessage(
    isEditing
      ? "Assignment updated successfully."
      : "Assignment added successfully."
  );
});

// Populate form for editing
function startEdit(assignment) {
  clearErrors();
  showMessage("");

  editingId = assignment.id;

  courseInput.value = assignment.course;
  titleInput.value = assignment.title;
  dueDateInput.value = assignment.dueDate;

  formHeading.textContent = "Edit Assignment";
  submitButton.textContent = "Save Changes";
  cancelEditButton.hidden = false;

  formHeading.scrollIntoView({
    behavior: "smooth"
  });

  courseInput.focus();
}

// Cancel editing
cancelEditButton.addEventListener("click", () => {
  resetForm();
  showMessage("Editing canceled.");
});

// Confirm assignment deletion
confirmDeleteButton.addEventListener("click", () => {
  if (deletingId !== null) {
    const success = manager.deleteAssignment(deletingId);

    if (success) {
      if (editingId === deletingId) {
        resetForm();
      }

      renderAssignments();
      showMessage("Assignment deleted successfully.");
    }
  }

  deleteDialog.close();
});

// Cancel assignment deletion
cancelDeleteButton.addEventListener("click", () => {
  deleteDialog.close();
});

// Clear pending deletion when dialog closes
deleteDialog.addEventListener("close", () => {
  deletingId = null;
});

// Initial application display
renderAssignments();