// Select the HTML elements used by the To-Do List.
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalTasksElement = document.getElementById("totalTasks");
const completedTasksElement = document.getElementById("completedTasks");
const emptyState = document.getElementById("emptyState");
const errorMessage = document.getElementById("errorMessage");

// Update the total and completed task counts.
function updateTaskCounts() {
    const allTasks = taskList.querySelectorAll(".task-item");
    const completedTasks = taskList.querySelectorAll(".task-checkbox:checked");

    totalTasksElement.textContent = allTasks.length;
    completedTasksElement.textContent = completedTasks.length;

    // Show the empty message only when the list has no tasks.
    emptyState.hidden = allTasks.length > 0;
}

// Create one task row and add it to the page.
function addTask(taskText) {
    const taskItem = document.createElement("li");
    taskItem.className = "task-item";

    const taskLabel = document.createElement("label");
    taskLabel.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    const taskTextElement = document.createElement("span");
    taskTextElement.className = "task-text";
    taskTextElement.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete task: " + taskText);

    // Put the checkbox and task text inside the label.
    taskLabel.append(checkbox, taskTextElement);

    // Put the task label and Delete button inside the list item.
    taskItem.append(taskLabel, deleteButton);

    // Add the newly created task row to the unordered list.
    taskList.appendChild(taskItem);

    // When checked, apply or remove the completed styling.
    checkbox.addEventListener("change", function () {
        taskTextElement.classList.toggle("completed", checkbox.checked);
        updateTaskCounts();
    });

    // Remove this task when its Delete button is clicked.
    deleteButton.addEventListener("click", function () {
        taskItem.remove();
        updateTaskCounts();
    });

    updateTaskCounts();
}

// Handle the form when the user clicks Add Task or presses Enter.
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // trim() removes spaces from the beginning and end of the input.
    const taskText = taskInput.value.trim();

    // Do not add an empty task or a task containing only spaces.
    if (taskText === "") {
        errorMessage.textContent = "Please enter a task before adding.";
        taskInput.focus();
        return;
    }

    addTask(taskText);

    // Clear the input after successfully adding the task.
    taskInput.value = "";
    errorMessage.textContent = "";
    taskInput.focus();
});

// Clear the validation message when the user starts typing.
taskInput.addEventListener("input", function () {
    if (taskInput.value.trim() !== "") {
        errorMessage.textContent = "";
    }
});

// Set the initial counts to zero and show the empty-list message.
updateTaskCounts();
