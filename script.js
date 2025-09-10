"use strict";

const container = document.querySelector("#container");
const gridBtn = document.querySelector("#gridbtn");

for (let i = 0; i < 256; i++) {
  let gridDiv = document.createElement("div");
  container.appendChild(gridDiv);

  gridDiv.addEventListener("mouseover", () => {
    gridDiv.style.backgroundColor = "black";
  });
}

gridBtn.addEventListener("click", () => {

  let input = prompt("add a new grid ex : 16,  max is 100");
  let newGrid = Number(input);

  if (newGrid < 1 || newGrid > 100 || newGrid === "" || isNaN(newGrid)) {

    alert("please enter a number between 1 and 100");

  } else {
    
    container.innerHTML = "";

    let squareSize = 500 / newGrid;

    for (let i = 0; i < newGrid * newGrid; i++) {
      let gridDiv = document.createElement("div");

      gridDiv.style.width = squareSize + "px";
      gridDiv.style.height = squareSize + "px";
      container.appendChild(gridDiv);

      gridDiv.addEventListener("mouseover", () => {
        gridDiv.style.backgroundColor = "black";
      });
    }
  }
});
