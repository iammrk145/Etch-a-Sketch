"use strict";

const container = document.querySelector("#container");
const gridBtn = document.querySelector("#gridbtn");
const blackBtn = document.querySelector("#blackbtn");
const rgbBtn = document.querySelector("#rgbbtn");
const darkBtn = document.querySelector("#darkbtn");

let currentColor = "black";
let darken = false;

function createGrid(size) {
  container.innerHTML = "";
  let squareSize = 500 / size;

  for (let i = 0; i < size * size; i++) {
    let gridDiv = document.createElement("div");
    gridDiv.style.width = squareSize + "px";
    gridDiv.style.height = squareSize + "px";
    gridDiv.dataset.opacity = "0";
    container.appendChild(gridDiv);

    gridDiv.addEventListener("mouseover", () => {
      if (currentColor === "black" && darken) {
        let opacity = parseFloat(gridDiv.dataset.opacity);
        if (opacity < 1) {
          opacity += 0.1;
          gridDiv.dataset.opacity = opacity.toString();
          gridDiv.style.backgroundColor = "black";
          gridDiv.style.opacity = opacity;
        }
      } else if (currentColor === "black") {
        gridDiv.style.backgroundColor = "black";
      } else if (currentColor === "rgb" && darken) {
        let opacity = parseFloat(gridDiv.dataset.opacity);
        if (opacity < 1) {
          opacity += 0.1;
          gridDiv.dataset.opacity = opacity.toString();
        }
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        gridDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        gridDiv.style.opacity = opacity;
      } else if (currentColor === "rgb") {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256); /*  */
        const b = Math.floor(Math.random() * 256);
        gridDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      }
    });
  }
}

createGrid(16);

gridBtn.addEventListener("click", () => {
  let input = Number(prompt("enter grid size : e.g. 16 for 16x16, max is 100"));
  let newGrid = input;
  if (newGrid < 1 || newGrid > 100 || newGrid === "" || isNaN(newGrid)) {
    alert("please enter a number between 1 and 100");
    return;
  }

  createGrid(newGrid);
});

blackBtn.addEventListener("click", () => (currentColor = "black"));
rgbBtn.addEventListener("click", () => (currentColor = "rgb"));
darkBtn.addEventListener("click", () => (darken = !darken));
