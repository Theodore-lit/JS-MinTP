// selection des éléments
const notification = document.getElementById("notification");
let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let columns = {
  todo: document.getElementById("todo"),
  progress: document.getElementById("progress"),
  done: document.getElementById("done"),
};
let trashList = document.getElementById("trashList");
let tasks = [];
let trash = [];
/**
 * Fonctionnalité utile
 */
// Gener un id unique
const uuid = function () {
  return Date.now() + Math.floor(Math.random()) * 1000;
};

function showNotification(message, type = "info") {
  notification.textContent = message;
  notification.style.color =
    type === "error" ? "red" : type === "success" ? "green" : "blue";
  notification.style.display = "block";

  setTimeout(() => {
    notification.style.display = "none";
  }, 3000);
}

showNotification("Bienvenue dans votre TodoList !");

/**
 * CRUD Tasks
 */
addBtn.addEventListener("click", () => {
  let taskText = input.value.trim();
  if (!taskText) {
    showNotification("Veuillez enter une tâche valide!", "error");
    return;
  }
  /**
   * {id: unique id, libele: taskText, status: "todo"| "progress" | "done"}
   */
  let newTask = {
    id: uuid(),
    libele: taskText,
    status: "todo",
  };
  tasks.push(newTask);
  input.value = "";
  render();
  showNotification("Tâche ajoutée avec succès !", "success");
});

function render() {
  // Afficher les tâches
  Object.values(columns).forEach((column) => (column.innerHTML = ""));
  tasks.forEach((task) => {
    const elements = createTaskElement(task);
    columns[task.status].appendChild(elements);
  });
  // afficher les éléments de la corbeille
  trashList.innerHTML = "";
  trash.forEach((task) => {
    const div = document.createElement("div");
    div.className = "task";
    div.style.cursor = "default";
    div.innerHTML = `
  <span>${task.libele}</span>
  <button onclick ="restoreTask(${task.id})">♻</button>
  <button onclick ="deleteForever(${task.id})">❌</button>
    `;
    trashList.appendChild(div);
  });
}

// Créer une tâche
function createTaskElement(task) {
  const div = document.createElement("div");
  div.className = "task";
  div.draggable = "true";
  div.dataset.id = task.id;
  div.innerHTML = `<span>${task.libele}</span>
  <button onclick ="removeTask(${task.id})" class="deleteBtn">🧺</button>`;

  div.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("id", task.id);
  });
  return div;
}

/**
 * drag and drop fonctionnality
 */
let taskListsElement = document.querySelectorAll(".task-list");
// autioriser le depot dans la colonne
taskListsElement.forEach((column) => {
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
    column.style.background = "rgba(227, 242, 255, 0.5)";
    setTimeout(() => {
      column.style.background = "white";
    }, 1000);
  });
  // gerer le depot
  column.addEventListener("drop", (e) => {
    // Récupérer l'id de la tâche
    const taskId = Number(e.dataTransfer.getData("id"));
    // trouver la tâche dans le tableau
    const task = tasks.find((t) => t.id === taskId);
    task.status = column.id;

    column.style.background = "rgba(227, 242, 255, 0.5)";
    setTimeout(() => {
      column.style.background = "white";
    }, 3000);
    showNotification("Déplacée avec succès !", "success");
    render();
  });
});

/**
 * Supprimer les tâches
 */
function removeTask(id) {
  const index = tasks.findIndex((t) => t.id == id);
  trash.push(tasks[index]);
  tasks.splice(index, 1);
  showNotification("Tâche supprimée avec succès !", "success");
  render();
}

// Restaure une tâches
function restoreTask(id) {
  const index = trash.findIndex((t) => t.id == id);
  tasks.push(trash[index]);
  trash.splice(index, 1);
  showNotification("Tâche restaurée", "success");
  render();
}

// szupprime definitivement une tâches
function deleteForever(id) {
  trash = trash.filter((t) => t.id !== id);
  showNotification("Tâche supprimée définitivement", "error");
  render();
}

// console.log(Boolean(10 > 9));
