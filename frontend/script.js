const API_URL = "http://localhost:8000/api";

// Fetch and display all tasks
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        const tasks = await response.json();
        
        const tasksList = document.getElementById("tasksList");
        tasksList.innerHTML = "";
        
        tasks.forEach(task => {
            const li = document.createElement("li");
            li.className = "task-item";
            li.innerHTML = `
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-desc">${task.description || "No description"}</div>
                </div>
                <span class="task-status ${task.status === 'completed' ? 'completed' : ''}" 
                      onclick="toggleStatus(${task.id}, '${task.status}')">
                    ${task.status}
                </span>
                <button class="task-delete" onclick="deleteTask(${task.id})">Delete</button>
            `;
            tasksList.appendChild(li);
        });
    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

// Add new task
async function addTask() {
    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDesc").value.trim();
    
    if (!title) {
        alert("Please enter a task title");
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description })
        });
        
        if (response.ok) {
            document.getElementById("taskTitle").value = "";
            document.getElementById("taskDesc").value = "";
            loadTasks();
        }
    } catch (error) {
        console.error("Error adding task:", error);
    }
}

// Toggle task status
async function toggleStatus(taskId, currentStatus) {
    const newStatus = currentStatus === "pending" ? "completed" : "pending";
    
    try {
        await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: newStatus })
        });
        loadTasks();
    } catch (error) {
        console.error("Error updating task:", error);
    }
}

// Delete task
async function deleteTask(taskId) {
    if (confirm("Are you sure?")) {
        try {
            await fetch(`${API_URL}/tasks/${taskId}`, { method: "DELETE" });
            loadTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    }
}

// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);