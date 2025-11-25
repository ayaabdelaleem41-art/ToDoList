// Array to store tasks
let tasks = [];

// Select elements based on your HTML
const taskInput = document.getElementById("textInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searshInput");
const filterButtons = document.querySelectorAll(".filtterbtn");
const taskList = document.getElementById("taskList");
const totalCount = document.getElementById("totalcount");
const clearAllBtn = document.querySelector(".ClaerAllBtn");

// Add Task
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (text === "") return;

    const task = {
        text: text,
        completed: false,
    };

    tasks.push(task);
    taskInput.value = "";

    renderTasks(tasks);
    updateCount();
});

// Render tasks
function renderTasks(array) {
    taskList.innerHTML = "";

    array.forEach((task, index) => {
        const li = document.createElement("li");

        // Text of task
        const span = document.createElement("span");
        span.textContent = task.text;

        // Completed styling
        if (task.completed) {
            span.classList.add("completed");
        }

        // Toggle completed
        span.addEventListener("click", () => {
            task.completed = !task.completed;
            renderTasks(tasks);
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete");

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks(tasks);
            updateCount();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Update total number
function updateCount() {
    totalCount.textContent = tasks.length;
}

// Search
searchInput.addEventListener("input", () => {
    const word = searchInput.value.toLowerCase();

    const filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(word)
    );

    renderTasks(filtered);
});

// Filters
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-filtter");

        if (type === "All") {
            renderTasks(tasks);
        } 
        else if (type === "completed") {
            renderTasks(tasks.filter(task => task.completed));
        } 
        else if (type === "pending") {
            renderTasks(tasks.filter(task => !task.completed));
        }
    });
});

// Clear All
clearAllBtn.addEventListener("click", () => {
    tasks = [];
    renderTasks(tasks);
    updateCount();
});