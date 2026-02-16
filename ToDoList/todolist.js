let corbeille = [
  // {
  //   todo: "Learn Node",
  //   todoId: 1,
  //   todoStatut: "todo",
  // },
  // {
  //   todo: "Learn PHP",
  //   todoId: 2,
  //   todoStatut: "progress",
  // },
  // {
  //   todo: "Eating",
  //   todoId: 3,
  //   todoStatut: "closed",
  // },
];
let tache = [
  // {
  //   todo: "Learn Node",
  //   todoId: 1,
  //   todoStatut: "todo",
  // },
  // {
  //   todo: "Learn PHP",
  //   todoId: 2,
  //   todoStatut: "progress",
  // },
  // {
  //   todo: "Eating",
  //   todoId: 3,
  //   todoStatut: "closed",
  // },
];

function getData() {
  const data = localStorage.getItem("tache");
  if (data) {
    tache = JSON.parse(data);
  }
}

function dataSave() {
  localStorage.setItem("tache", JSON.stringify(tache));
}
getData();

function getCorbData() {
  const corbData = localStorage.getItem("corb");
  if (corbData) {
    corbeille = JSON.parse(corbData);
  }
}

function corbDataSave() {
  localStorage.setItem("corb", JSON.stringify(corbeille));
}
getCorbData();

let formCreate = document.querySelector(".formCreate");
let inputCreate = document.querySelector("#mainInput");
let todoContainer = document.querySelector(".todoContainer");
let inProgressContainer = document.querySelector(".inProgressContainer");
let closedContainer = document.querySelector(".closedContainer");
let todoElement = document.querySelectorAll(".todoElement");
let iconeSupprimer = document.querySelector("fa-xmark");
let todoNumber = document.querySelector(".todoNumber");
let progressNumber = document.querySelector(".progressNumber");
let closedNumber = document.querySelector(".closedNumber");
let trash = document.querySelector(".trash");
let corbeilleNumber = document.querySelector(".corbeilleNumber");
let empty = document.createElement("button");

showTodo();
showTash();

// Fonction message
function toast(text, color) {
  let toast = document.querySelector(".toast");
  let toastContaint = document.createElement("div");
  toast.textContent = "";
  toastContaint.classList.add("toastShow");
  toastContaint.textContent = text;
  toastContaint.style.color = color;
  toast.append(toastContaint);

  setTimeout(() => {
    toastContaint.classList.remove("toastShow");
    toastContaint.textContent = "";
  }, 2000);
}

// Fonction d'affichage
function showTodo() {
  getData();
  todoContainer.textContent = "";
  for (const elm of tache) {
    let todoContaint = document.createElement("div");
    todoContaint.textContent = elm.todo;
    todoContaint.classList.add("todoElement");
    // Autoriser le drag and drop sur les éléments dès l'affichage
    todoContaint.setAttribute("draggable", "true");
    // Icone de suppression
    let trashIcone = document.createElement("i");
    trashIcone.classList.add("fa-solid");
    trashIcone.classList.add("fa-trash");
    trashIcone.setAttribute("title", "Ajouter à la corbeille");
    todoContaint.append(trashIcone);
    // Icone de suppression
    // let dlteIcone = document.createElement("i");
    // dlteIcone.classList.add("fa-solid");
    // dlteIcone.classList.add("fa-xmark");
    // dlteIcone.setAttribute("title", "Supprimer Définitivement");
    // todoContaint.append(dlteIcone);
    // Récuperer l'id de l'élément
    todoContaint.dataset.id = elm.todoId;

    // Classer les tâches selon leur statut dès l'affichage
    if (elm.todoStatut == "todo") {
      todoContainer.appendChild(todoContaint);
    }
    if (elm.todoStatut == "progress") {
      inProgressContainer.appendChild(todoContaint);
    }
    if (elm.todoStatut == "closed") {
      closedContainer.appendChild(todoContaint);
    }
    // Préparer l'élement au drag
    // Début du drag
    todoContaint.addEventListener("dragstart", (ev) => {
      todoContaint.classList.add("dragging");
    });
    // Fin du drag
    todoContaint.addEventListener("dragend", (ev) => {
      todoContaint.classList.remove("dragging");
    });
  }
  // Réinitialisation de l'input de création
  document.querySelector("#mainInput").value = "";
  // Mise à jour du compteur
  counter();
}

function addTodo() {
  if (inputCreate.value.trim() == "") {
    // Affichage du message de champ vide
    toast("Champ vide ⭕", "red");
  }

  if (inputCreate.value.trim() != "") {
    let newTodo = {
      todo: inputCreate.value.trim(),
      todoId: Date.now(),
      todoStatut: "todo",
    };

    // Ajout au tableau et sauvegarde dans le localstorage
    tache.push(newTodo);
    dataSave();

    // Affichage des taches dans le DOM avec réinitialisation des conteneurs
    inProgressContainer.textContent = "";
    closedContainer.textContent = "";
    showTodo();

    // Affichage du message d'ajout
    toast("Tâche ajoutée ✔✔", "green");
  }
}

formCreate.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo();
});

// Vider la corbeille
function emptyTrash() {
  if (corbeille.length >= 1) {
    empty.textContent = "vider";
    empty.classList.add("empty");
    trash.appendChild(empty);
  }
}
emptyTrash();

// Ajout des tâches à la corbeille
let idElmSup;
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("fa-trash")) {
    idElmSup = e.target.parentElement.dataset.id;
    let check = document.createElement("div");
    check.classList.add("check");
    check.innerHTML = `
    <p>Êtes-vous sûr de supprimer cette tâche ??</p>
        <button class="yes">Oui</button>
        <button class="no">Annuler</button>
    `;
    // document.querySelector(".toastShow").classList.remove("toastShow");
    // document.querySelector(".toastShow").textContent = "";
    document.querySelector(".toast").textContent = "";
    check.style.top = "100px";
    document.querySelector("body").appendChild(check);
  }
});
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("yes")) {
    tache.map((t) => {
      if (t.todoId == idElmSup) {
        corbeille.push(t);
      }
    });
    tache = tache.filter((t) => t.todoId != idElmSup);

    dataSave();
    corbDataSave();
    inProgressContainer.textContent = "";
    closedContainer.textContent = "";
    showTodo();
    trash.textContent = "";
    showTash();

    document.querySelector(".check").innerHTML = "";
    document.querySelector(".check").classList.remove("check");
    toast("Ajoutée à la corbeille 🧺", "rgba(51, 1, 9, 1)");
    emptyTrash();
  } else if (e.target.classList.contains("no")) {
    document.querySelector(".check").innerHTML = "";
    document.querySelector(".check").classList.remove("check");
  }
});

// Modification d'une tâche après double click
document.addEventListener("dblclick", (event) => {
  if (event.target.classList.contains("todoElement")) {
    let idElmToEdit = event.target.dataset.id;
    let EditContainer = document.createElement("div");
    EditContainer.classList.add("mdf");
    EditContainer.innerHTML = `<form action="" method="post" class="formEdit">
    <input type="text" id="edit" placeholder="Modifier">
    <button type="submit" id="btnEdit">Modifier</button>
    </form> 
    `;
    document.querySelector("body").appendChild(EditContainer);
    let inputEdit = document.querySelector("#edit");
    tache.forEach((t) => {
      if (idElmToEdit == t.todoId) {
        inputEdit.value = t.todo;
        inputEdit.focus();
      }
    });
    let formEdit = document.querySelector(".formEdit");
    formEdit.addEventListener("submit", () => {
      for (let tch of tache) {
        if (idElmToEdit == tch.todoId) {
          tch.todo = inputEdit.value;
        }
      }
      dataSave();
      inProgressContainer.textContent = "";
      closedContainer.textContent = "";
      showTodo();
      toast("Modiffiée 🖊", "rgb(20, 73, 20)");
      inputEdit.value = "";
      EditContainer.innerHTML = "";
      EditContainer.classList.remove("mdf");
    });
  }
  counter();
});

// Evènnement du drag over et du drag drop sur les dropZone
let allContainer = [todoContainer, inProgressContainer, closedContainer];
allContainer.forEach((container) => {
  container.addEventListener("dragover", (ev) => {
    ev.preventDefault();
  });

  container.addEventListener("drop", (ev) => {
    let dragDrop = document.querySelector(".dragging");
    container.append(dragDrop);
    if (ev.target.classList.contains("todoContainer")) {
      tache.forEach((elem) => {
        if (elem.todoId == dragDrop.dataset.id) {
          elem.todoStatut = "todo";
        }
      });
    }
    if (ev.target.classList.contains("inProgressContainer")) {
      tache.forEach((elem) => {
        if (elem.todoId == dragDrop.dataset.id) {
          elem.todoStatut = "progress";
        }
      });
    }
    if (ev.target.classList.contains("closedContainer")) {
      tache.forEach((elem) => {
        if (elem.todoId == dragDrop.dataset.id) {
          elem.todoStatut = "closed";
        }
      });
    }
    dataSave();
    counter();
  });
});

function counter() {
  todoNumber.textContent = todoContainer.children.length;
  progressNumber.textContent = inProgressContainer.children.length;
  closedNumber.textContent = closedContainer.children.length;
  corbeilleNumber.textContent = corbeille.length;
}
counter();

function showTash() {
  getCorbData();
  for (const elm of corbeille) {
    let trashContaint = document.createElement("div");
    trashContaint.textContent = elm.todo;
    trashContaint.classList.add("trashElement");
    // Icone de restoration
    let restoreIcone = document.createElement("i");
    restoreIcone.classList.add("fa-solid");
    restoreIcone.classList.add("fa-trash-can-arrow-up");
    restoreIcone.setAttribute("title", "Restaurer");
    trashContaint.append(restoreIcone);
    // Icone de suppression
    let dlteIcone = document.createElement("i");
    dlteIcone.classList.add("fa-solid");
    dlteIcone.classList.add("fa-xmark");
    dlteIcone.setAttribute("title", "Supprimer Définitivement");
    trashContaint.append(dlteIcone);
    // Récuperer l'id de l'élément
    trashContaint.dataset.id = elm.todoId;

    if (elm.todoStatut == "todo") {
      trashContaint.style.borderColor = "rgba(32, 29, 29, 1)";
      trashContaint.style.color = "rgba(32, 29, 29, 1)";
    }
    if (elm.todoStatut == "progress") {
      trashContaint.style.borderColor = "rgb(223, 4, 223)";
      trashContaint.style.color = "rgb(223, 4, 223)";
    }
    if (elm.todoStatut == "closed") {
      trashContaint.style.borderColor = "rgb(1, 202, 1)";
      trashContaint.style.color = "rgb(1, 202, 1)";
    }
    trash.appendChild(trashContaint);
    counter();
  }
}

// Restauration et suppression des tâches
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("fa-trash-can-arrow-up")) {
    let idElmRes = e.target.parentElement.dataset.id;
    corbeille.map((t) => {
      if (t.todoId == idElmRes) {
        tache.push(t);
      }
    });
    corbeille = corbeille.filter((t) => t.todoId != idElmRes);

    dataSave();
    corbDataSave();
    inProgressContainer.textContent = "";
    closedContainer.textContent = "";
    showTodo();
    trash.textContent = "";
    showTash();

    toast("Tâche Restaurée", "rgba(5, 206, 55, 1)");
  }

  if (e.target.classList.contains("fa-xmark")) {
    let idElmRes = e.target.parentElement.dataset.id;
    // corbeille.map((t) => {
    //   if (t.todoId == idElmRes) {
    //     tache.push(t);
    //   }
    // });
    corbeille = corbeille.filter((t) => t.todoId != idElmRes);
    tache = tache.filter((t) => t.todoId != idElmRes);

    dataSave();
    corbDataSave();
    inProgressContainer.textContent = "";
    closedContainer.textContent = "";
    showTodo();
    trash.textContent = "";
    showTash();

    toast("Tâche supprimée❌", "red");
  }
  emptyTrash();
  counter();
});

empty.addEventListener("click", () => {
  corbeille = [];
  corbDataSave();
  trash.textContent = "";
});
