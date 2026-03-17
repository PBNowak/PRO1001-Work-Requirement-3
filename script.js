let todos = [
    {id: 1, text: "Learn JavaScript"},
    {id: 2, text: "Build a to-do app"},
    {id: 3, text: "Master DOM manipulation"}
];

// TODO: Select and store references to the necessary DOM elements:
const todoList = document.getElementById("todo-list");
const todoInput = document.getElementById("todo-input");
const addButton = document.getElementById("add-button");

// Create todo item element
function createTodoElement(todo) {
     const li = document.createElement("li");
    li.classList.add("todo-item");

    const span = document.createElement("span");
    span.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        deleteTodo(todo.id);
    });

    li.appendChild(span);
    li.appendChild(deleteButton);

    return li;
}

// Render todos
function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach(function (todo) {
        const todoElement = createTodoElement(todo);
        todoList.appendChild(todoElement);
    });
}

// Add todo
function addTodo() {
    const text = todoInput.value.trim();

    if (text !== "") {
        const newTodo = {
            id: Date.now(),
            text: text
        };

        todos.push(newTodo);
        todoInput.value = "";
        renderTodos();
    }
}

// Delete todo
function deleteTodo(id) {
    // TODO: Implement this function
    // 1. Remove the todo with the given id from the todos array
    // 2. Call renderTodos() to update the display
}

// TODO: Add a click event listener to the add button that calls addTodo

// TODO: Add a keypress event listener to the input field 
// that calls addTodo when the Enter key is pressed

// Initial render
renderTodos();