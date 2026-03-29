// ================= LOAD =================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ================= DISPLAY =================
function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = "<p>No tasks yet 😢</p>";
        return;
    }

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            <span>${task}</span>
            <button onclick="deleteTask(${index})">❌</button>
        `;
        list.appendChild(li);
    });
}

// ================= ADD =================
function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    displayTasks();
}

// ================= DELETE =================
function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// ================= CLEAR ALL =================
function clearAllTasks() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        localStorage.removeItem("tasks");
        displayTasks();
    }
}

// ================= INIT =================
displayTasks();