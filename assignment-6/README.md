# Assignment 6 – DOM Manipulation

This assignment contains two separate applications built using HTML, CSS and JavaScript.

## Folder structure

- `Q1-Counter/` – Counter Application
- `Q2-ToDo-List/` – To-Do List Application

Each application has three files:
- `index.html` – page structure
- `style.css` – design and styling
- `script.js` – functionality and DOM manipulation

## How to run

1. Extract the ZIP file.
2. Open the `Q1-Counter` folder.
3. Double-click `index.html` or open it with your browser.
4. To run the second application, open `Q2-ToDo-List/index.html`.

No installation or server is required.

## Main JavaScript concepts used

### Counter
- `document.getElementById()` selects HTML elements.
- `addEventListener("click", ...)` responds to button clicks.
- `textContent` updates the displayed number.
- `classList.remove()` and `classList.add()` change the counter's color class.
- `if / else if / else` checks whether the number is positive, negative or zero.

### To-Do List
- `addEventListener("submit", ...)` handles the form submission.
- `event.preventDefault()` stops the browser from reloading the page.
- `trim()` removes extra spaces and helps prevent empty tasks.
- `document.createElement()` creates new HTML elements through JavaScript.
- `append()` and `appendChild()` insert the elements into the page.
- `textContent` displays the task text safely.
- `classList.toggle()` applies or removes the completed style.
- `remove()` deletes a task from the page.
- `querySelectorAll()` finds tasks and checked checkboxes.
- `updateTaskCounts()` refreshes the total and completed task counts.
