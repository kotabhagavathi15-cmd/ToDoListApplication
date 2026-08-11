const API_URL = "/tasks";

let allTasks = [];
let currentFilter = "All";


window.onload = function () {
    loadTasks();
};


// Get all tasks
function loadTasks() {

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            allTasks = data;

            displayTasks(allTasks);

        })
        .catch(error => {
            console.error("Error:", error);
        });
}


// Display tasks
function displayTasks(tasks) {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML = "<p>No tasks found.</p>";

        return;
    }


    tasks.forEach(task => {

        const taskCard = document.createElement("div");

        taskCard.className = "task-card";

        taskCard.innerHTML = `

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p class="status">
                Status: ${task.status}
            </p>

            <button
                class="complete-btn"
                onclick="completeTask(${task.id})">
                Complete
            </button>

            <button
                class="edit-btn"
                onclick="editTask(${task.id})">
                Edit
            </button>

            <button
                class="delete-btn"
                onclick="deleteTask(${task.id})">
                Delete
            </button>

        `;

        taskList.appendChild(taskCard);

    });
}


// Add task
function addTask() {

    const title =
        document.getElementById("title").value;

    const description =
        document.getElementById("description").value;

    const status =
        document.getElementById("status").value;


    if (title === "") {

        alert("Please enter task title");

        return;
    }


    const task = {

        title: title,

        description: description,

        status: status

    };


    fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(task)

    })

    .then(response => response.json())

    .then(data => {

        alert("Task added successfully!");

        document.getElementById("title").value = "";

        document.getElementById("description").value = "";

        loadTasks();

    })

    .catch(error => {

        console.error("Error:", error);

    });

}


// Delete task
function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }


    fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    })

    .then(response => {

        alert("Task deleted successfully!");

        loadTasks();

    })

    .catch(error => {

        console.error("Error:", error);

    });

}


// Complete task
function completeTask(id) {

    const task = allTasks.find(t => t.id === id);

    if (!task) {
        return;
    }


    const updatedTask = {

        title: task.title,

        description: task.description,

        status: "Completed"

    };


    fetch(`${API_URL}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(updatedTask)

    })

    .then(response => response.json())

    .then(data => {

        alert("Task completed!");

        loadTasks();

    });

}


// Edit task
function editTask(id) {

    const task = allTasks.find(t => t.id === id);

    if (!task) {
        return;
    }


    const newTitle =
        prompt("Enter task title:", task.title);

    if (newTitle === null) {
        return;
    }


    const newDescription =
        prompt("Enter description:", task.description);

    if (newDescription === null) {
        return;
    }


    const newStatus =
        prompt(
            "Enter status (Pending / In Progress / Completed):",
            task.status
        );


    if (newStatus === null) {
        return;
    }


    const updatedTask = {

        title: newTitle,

        description: newDescription,

        status: newStatus

    };


    fetch(`${API_URL}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(updatedTask)

    })

    .then(response => response.json())

    .then(data => {

        alert("Task updated successfully!");

        loadTasks();

    });

}


// Search tasks
function searchTasks() {

    const searchText =
        document.getElementById("search")
        .value
        .toLowerCase();


    const filteredTasks = allTasks.filter(task =>

        task.title.toLowerCase()
            .includes(searchText)

        ||

        task.description.toLowerCase()
            .includes(searchText)

    );


    displayTasks(filteredTasks);

}


// Filter tasks
function filterTasks(status) {

    currentFilter = status;


    if (status === "All") {

        displayTasks(allTasks);

        return;
    }


    const filteredTasks = allTasks.filter(task =>

        task.status === status

    );


    displayTasks(filteredTasks);

}