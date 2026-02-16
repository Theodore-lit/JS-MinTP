let saveRecords = [];
function getData() {
  const data = localStorage.getItem("records");
  if (data) {
    saveRecords = JSON.parse(data);
  }
}

function dataSave() {
  localStorage.setItem("records", JSON.stringify(saveRecords));
}
getData();

// let buttons = document.querySelector(".buttons");
let btnReset = document.querySelector(".btnReset");
let btnSave = document.querySelector(".btnSave");
function btn() {
  btnReset.textContent = "";
  btnSave.textContent = "";
  let rst = document.createElement("button");
  rst.textContent = "Réinitialiser";
  rst.classList.add("reset");
  btnReset.append(rst);
  let sv = document.createElement("button");
  sv.textContent = "Enregistrer";
  sv.classList.add("save");
  btnSave.append(sv);
}

let chronoContainer = document.querySelector(".chronoContainer");
let millisecondes = document.querySelector("#millisecondes");
let secondes = document.querySelector("#secondes");
let minutes = document.querySelector("#minutes");
let heures = document.querySelector("#heures");
let startStop = document.querySelector("#startStop");
let reset = document.querySelector(".reset");
let save = document.querySelector(".save");
let records = document.querySelector("#records");
startStop.classList.add("start");

for (let elm of saveRecords) {
  let recordContaint = document.createElement("div");
  recordContaint.classList.add("li");
  recordContaint.textContent = elm;
  records.appendChild(recordContaint);
}

let t = 0;
let sec = 0;
let min = 0;
let h = 0;
let idSetInterval;

chronoContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("start")) {
    idSetInterval = setInterval(() => {
      // Incrémenter les mlliisecondes
      t +=4;
      millisecondes.textContent = t.toString().padStart(3, "0");
      //   Passer en seconde
      if (t >= 999) {
        t = 0;
        // La seconde s'incrémente
        sec++;
        secondes.textContent = sec.toString().padStart(2, "0");
      }

      // Passsons en minutes
      if (sec > 59) {
        sec = 0;
        // La minute s'incrémente
        min++;
        minutes.textContent = min.toString().padStart(2, "0");
      }
      if (min > 59) {
        min = 0;
        // L'heure s'incrémente
        h++;
        heures.textContent = h.toString().padStart(2, "0");
      }
    }, 1);
    btn();
    startStop.textContent = "Arrêter";
    startStop.classList.remove("start");
    startStop.classList.add("stop");
  } else if (e.target.classList.contains("stop")) {
    clearInterval(idSetInterval);
    startStop.textContent = "Démarrer";
    startStop.classList.remove("stop");
    startStop.classList.add("start");
  }
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("reset")) {
    t = 0;
    sec = 0;
    min = 0;
    h = 0;
    secondes.textContent = "00";
    minutes.textContent = "00";
    heures.textContent = "00";
    millisecondes.textContent = "000";
    startStop.textContent = "Démarrer";
    startStop.classList.remove("stop");
    startStop.classList.add("start");
    btnSave.textContent = "";
    btnReset.textContent = "";
    clearInterval(idSetInterval);
  }
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("save")) {
    getData();
    let list = document.createElement("li");
    // let recordContaint = document.createElement("div");
    // recordContaint.classList.add("li");
    saveRecords.push(`${h.toString().padStart(2, "0")} : ${min
      .toString()
      .padStart(2, "0")} : ${sec.toString().padStart(2, "0")} : ${t
      .toString()
      .padStart(3, "0")}`);
    dataSave();
    for (let elm of saveRecords) {
      list.textContent = elm;
      records.prepend(list);
    }
  }
});
