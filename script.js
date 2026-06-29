const API_URL = 'http://localhost:8080/api/tasks';

document.getElementById('taskForm').onsubmit = async (e) => {
    e.preventDefault();
    const task = {
        title: document.getElementById('title').value,
        priority: document.getElementById('priority').value
    };
    
    await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(task)
    });
    loadTasks();
    e.target.reset();
};

async function loadTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    document.getElementById('tasks').innerHTML = tasks.map(t => 
        `<div class="task">
            <span>${t.title} (${t.priority})</span>
            <button onclick="deleteTask(${t.id})">Delete</button>
        </div>`
    ).join('');
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, {method: 'DELETE'});
    loadTasks();
}

loadTasks();