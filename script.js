let todos = [];
let todoIdCounter = 1;

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", onAddTodo);
searchInput.addEventListener("input", onSearchTodo);

function onAddTodo() {
    const text = taskInput.value.trim();
    if (text === "") return alert("Enter a todo!");
    if (todos.some(todo => todo.text.toLowerCase() === text.toLowerCase()))
        return alert("Todo already exists!");

    const todo = {
        id: todoIdCounter++,
        text,
        completed: false
    };

    todos.push(todo);
    const li = createTodoElement(todo);
    taskList.appendChild(li);
    taskInput.value = "";
}

function createTodoElement(todo) {
    const li = document.createElement("li");
    li.id = `todo-${todo.id}`;
    li.className = todo.completed ? "completed" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => onChangeStatusTodo(todo.id));

    const span = document.createElement("span");
    span.textContent = todo.text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => onDeleteTodo(todo.id));

    li.append(checkbox, span, delBtn);
    return li;
}

function onDeleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    const li = document.getElementById(`todo-${id}`);
    if (li) li.remove();
}

function onChangeStatusTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    todo.completed = !todo.completed;
    const li = document.getElementById(`todo-${id}`);
    if (li) li.classList.toggle("completed");
}

function onSearchTodo() {
    const query = searchInput.value.toLowerCase();
    todos.forEach(todo => {
        const li = document.getElementById(`todo-${todo.id}`);
        if (li) {
            li.style.display = todo.text.toLowerCase().includes(query) ? "flex" : "none";
        }
    });
}
