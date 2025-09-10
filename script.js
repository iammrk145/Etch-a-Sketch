'use strict';

const container = document.querySelector('#container');

for( let i = 0; i < 256; i++){

    const gridDiv = document.createElement('div');
    container.appendChild(gridDiv);

    gridDiv.addEventListener('mouseover', () => {
        gridDiv.style.backgroundColor = 'black'
    })
}
