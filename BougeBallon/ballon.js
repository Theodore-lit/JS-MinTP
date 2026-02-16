let ballon = document.querySelector("#ballon");

function changeColor() {
  let couleurs = [
    "#9fb7ccff",
    "#e6c762",
    "#92e662",
    "#0bb1e4",
    "#b90be4",
    "#e40b8a",
    "#d6e40b",
    "#161610ff",
  ];
  const index = Math.floor(Math.random() * couleurs.length);
  ballon.style.backgroundColor = couleurs[index];
}

document.addEventListener("keydown", (event) => {
  if (event.key == " ") {
    changeColor();
  }
});

// Position intial du ballon
let x = 0;
let y = 0;

// La vitesse à l'initial

let dx = 1;
let dy = 1;

// Evènement de déplacement du ballon
document.addEventListener("keydown", (event) => {
  if (event.key == "ArrowRight") {
    x += 15;
  }
  if (event.key == "ArrowLeft") {
    x -= 15;
  }
  if (event.key == "ArrowUp") {
    y -= 15;
  }
  if (event.key == "ArrowDown") {
    y += 15;
  }
  ballon.style.transform = `translate(${x}px , ${y}px)`;
});

// Animation
let px = 10;
let py = 10;

// let animationInterval = setInterval(() => {}, 1000);
let animationInterval;
let animate = false;

function animation() {
  py += dy;
  px += dx;

  if (py + 80 >= window.innerHeight) {
    dy = -dy;
    changeColor();
  }

  if (py <= 0) {
    dy = -dy;
    // dx = -dx;
    changeColor();
  }

  if (px + 80 >= window.innerWidth) {
    dx = -dx;
    changeColor();
  }

  if (px <= 0) {
    dx = -dx;
    // dy = -dy;
    changeColor();
  }

  ballon.style.top = py + "px";
  ballon.style.left = px + "px";
}
// animationInterval = requestAnimationFrame(animation);

let animer;
document.addEventListener("keydown", (event) => {
  if (event.key == "p" && animate == false) {
    animer = setInterval(() => {
      animation();
    });
    animate = true;
  }

  if (event.key == "Enter" && animate == true) {
    animer = setInterval(() => {
      animation();
    });
    animate = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key == "o") {
    clearInterval(animer);
    animate = false;
  }
});
