const todolist = document.getElementById("todoList");
const form = document.getElementById("myForm");
const inputTask = document.getElementById("taskInput");
const message = document.getElementById("message");
const filters = {
  all: document.getElementById("all"),
  active: document.getElementById("actived"),
  completed: document.getElementById("completed"),
};


let tasks = [];
let currentFilter = "all";

if (tasks.length === 0) {
  message.innerHTML = "No tasks yet";
}

filters.all.addEventListener("click", () => {
  currentFilter = "all";
  activeFilter("all");
  render();
});

filters.active.addEventListener("click", () => {
  currentFilter = "active";
  activeFilter("actived");
  render();
});

filters.completed.addEventListener("click", () => {
  currentFilter = "completed";
  activeFilter("completed");
  render();
});

function activeFilter(activeId) {
  document.getElementById("all").classList.remove("active");
  document.getElementById("actived").classList.remove("active");
  document.getElementById("completed").classList.remove("active");

  document.getElementById(activeId).classList.add("active");
}

activeFilter("all");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = inputTask.value.trim();
  if (!value) return alert("Please input a task");

  const newTask = {
    id: Date.now(),
    text: value,
    completed: false,
  };
  tasks.push(newTask);
  inputTask.value = "";
  saveToLocalStorage();
  render();
  console.log(tasks);
});

function render() {
  todolist.innerHTML = "";
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    message.innerHTML =
      currentFilter === "active"
        ? "No active task"
        : currentFilter == "completed"
        ? "No completed task"
        : "No tasks yet";
    message.style.display = "block";
  } else {
    message.style.display = "none";
  }

  filteredTasks.forEach((task) => {
    renderTask(task);
  });


}

function renderTask(task) {
  const todoItem = document.createElement("div");
  todoItem.className = "todo-item";

  const todoCheckbox = document.createElement("div");
  todoCheckbox.className = "todo-checkbox";
  if (task.completed) {
    todoCheckbox.classList.add("checked");
    todoItem.classList.add("completed");
  }
  todoCheckbox.addEventListener("click", () => {
    todoCheckbox.classList.toggle("checked");
    task.completed = todoCheckbox.classList.contains("checked");
    saveToLocalStorage();
    render();
  });

  const todoText = document.createElement("span");
  todoText.className = "todo-text";
  todoText.textContent = task.text;

  const todoActions = document.createElement("div");
  todoActions.className = "todo-actions";

  const editBtn = document.createElement("button");
  editBtn.classList.add("action-btn", "edit-btn");
  editBtn.textContent = "✏️";
  editBtn.addEventListener("click", () =>
    handleEdit(todoCheckbox, todoText, task, editBtn)
  );

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("action-btn", "delete-btn");
  deleteBtn.textContent = "🗑️";
  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    saveToLocalStorage();
    render();
  });

  todoActions.append(editBtn, deleteBtn);
  todoItem.append(todoCheckbox, todoText, todoActions);
  todolist.appendChild(todoItem);
}

function handleEdit(todoCheckbox, todoText, task, editBtn) {
  todoCheckbox.style.display = "none";
  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = task.text;

  const saveBtn = document.createElement("button");
  saveBtn.className = "save-btn";
  saveBtn.textContent = "Save";

  todoText.replaceWith(editInput);
  editBtn.replaceWith(saveBtn);

  saveBtn.addEventListener("click", () => {
    task.text = editInput.value || task.text;
    saveToLocalStorage();
    render();
  });
}

function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadToLocalStorage() {
  const stored = localStorage.getItem("tasks");
  if (stored) {
    tasks = JSON.parse(stored);
  }
}

loadToLocalStorage();
render();
