// Elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Load existing tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li =document.createElement("li");
        li.className = "task-item" + (task.completed ? " completed" : "");

        li.innerHTML = `
        <span class = "task-text">${task.text}</span>
        <div class="task-actions">
            <button class="complete-btn">✓</button>
            <button class="edit-btn">✎</button>
            <button class="delete-btn">🗑</button>

        </div>
        `;

        // Complete button 
        li.querySelector(".complete-btn").onclick = () => {
            tasks[index].completed =!tasks[index].completed;
            saveAndRender();
        };

        // Edit Button
        li.querySelector(".edit-btn").onclick = () => {
            const newText = prompt("Edit task:", task.text);
            if (newText) {
                tasks[index].text = newText.trim();
                saveAndRender();
            }
        };

        // Delete Button
        li.querySelector(".delete-btn").onclick = () => {
            tasks.splice(index, 1);
            saveAndRender();
        };

        taskList.appendChild(li);
    });
}

// Add task Event
addBtn.onclick = () => {
    const text = taskInput.value.trim();
    if (text !== "") {
        tasks.push({ text, completed: false });
        taskInput.value = "";
        saveAndRender();
    }
};

// Save & Render 
function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

// Initial Render
renderTasks();