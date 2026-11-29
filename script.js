const todoInput = document.getElementById("todo-input");
const btnAdd = document.getElementById("btnAdd");
const todoList = document.getElementById("todo-list");
let tasks = [];

let savedTasks = localStorage.getItem("tasks");

if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
}

tasks.forEach((task) => {
    renderTask(task);
});

updateTask();
updateTaskcompleted();
btnAdd.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    todoInput.value = "";
    updateTask();
    updateTaskcompleted();
    saveTask();
    renderTask(newTask);
});

function updateTask() {
    const totalTask = document.querySelector(".total-task-count");
    totalTask.textContent = tasks.length;
}
function updateTaskcompleted() {
    const completedTask = tasks.filter((task) => task.completed).length;
    const completedCount = document.querySelector(".completed-count");
    completedCount.textContent = `${completedTask}/${tasks.length}`;
}

function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.classList.toggle("completed", task.completed);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        li.classList.toggle("completed", task.completed);
        saveTask();
        updateTaskcompleted();
    });

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    li.append(checkbox, taskText);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
        tasks = tasks.filter((item) => item.id !== task.id);
        li.remove();
        saveTask();
        updateTask();
        updateTaskcompleted();
    });

    li.append(deleteButton);
    todoList.appendChild(li);
}

function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}