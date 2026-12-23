const board = document.getElementById("board");
const files = "abcdefgh";


for (let i = 8; i > 0; i--) { 
    const row = document.createElement("div");
    row.id = "row" + i;
    row.classList.add("row");
    for (let j = 0; j < 8; j++) {
        const square = document.createElement("div");
        square.id = files[j] + i;
        square.classList.add("square")
        row.appendChild(square);
    }
    board.appendChild(row);
}

