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
deleteButton.classList.add("delete-btn");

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
    todos = todos.filter(function (todo) {
        return todo.id !== id;
    });

    renderTodos();
}

addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTodo();
    }
});

// Initial render
renderTodos();