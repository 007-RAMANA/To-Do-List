const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskCount() {
    const remaining =
        tasks.filter(task => !task.completed).length;

    document.getElementById("taskCount").textContent =
        `${remaining} task${remaining !== 1 ? "s" : ""} remaining`;
}

function renderTasks(filter = currentFilter) {

    currentFilter = filter;

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "active") {
        filteredTasks =
            tasks.filter(task => !task.completed);
    }

    if (filter === "completed") {
        filteredTasks =
            tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">
                <button onclick="toggleTask(${task.id})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button onclick="editTask(${task.id})">
                    Edit
                </button>

                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

function toggleTask(id) {

    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveTasks();
    renderTasks();
}

function editTask(id) {

    const task =
        tasks.find(task => task.id === id);

    const newText =
        prompt("Edit task:", task.text);

    if (newText && newText.trim() !== "") {

        task.text = newText.trim();

        saveTasks();
        renderTasks();
    }
}

function deleteTask(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

function filterTasks(filter) {
    renderTasks(filter);
}

/* Date & Time */

function updateDateTime() {

    const now = new Date();

    document.getElementById("datetime").textContent =
        now.toLocaleString();
}

setInterval(updateDateTime, 1000);
updateDateTime();

/* Theme */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const darkMode =
        document.body.classList.contains("dark-mode");

    localStorage.setItem("darkMode", darkMode);

    themeToggle.textContent =
        darkMode
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
});

if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent =
        "☀️ Light Mode";
}

renderTasks();