"use strict";

const container = document.querySelector("#container");
const gridBtn = document.querySelector("#gridbtn");
const blackBtn = document.querySelector("#blackbtn");
const rgbBtn = document.querySelector("#rgbbtn");
const darkBtn = document.querySelector("#darkbtn");
const resetBtn = document.querySelector('#reset');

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
        gridDiv.style.opacity = "1";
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
        gridDiv.style.opacity = "1";
      }
    });
  }
}
let currentSize = 16;
createGrid(currentSize);

gridBtn.addEventListener("click", () => {
  let input = Number(prompt("enter grid size : e.g. 16 for 16x16, max is 100"));
  
  if (input < 1 || input > 100 || input === "" || isNaN(input)) {
    alert("please enter a number between 1 and 100");
    return;
  }
  currentSize = input;
  createGrid(currentSize);
});

blackBtn.addEventListener("click", () => (currentColor = "black"));
rgbBtn.addEventListener("click", () => (currentColor = "rgb"));
darkBtn.addEventListener("click", () => (darken = !darken));


resetBtn.addEventListener('click', () => {
    const allSquare = container.querySelectorAll('div');
    allSquare.forEach(square => {
        square.style.backgroundColor = "";
        square.style.opacity = "1";
    })
    darken = false;
});