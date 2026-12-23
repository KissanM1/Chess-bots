const board = document.getElementById("board");
const files = "abcdefgh";


for (let i = 8; i > 0; i--) { 
    const row = document.createElement("div");
    row.id = "row" + i;
    row.classList.add("row");
    for (let j = 0; j < 8; j++) {
        const square = document.createElement("div");
        const colour = ((i + j + 1) % 2 === 0) ? "light" : "dark";
        console.log(colour);
        square.id = files[j] + i;
        square.classList.add("square")
        square.classList.add(colour);
        row.appendChild(square);
    }
    board.appendChild(row);
}

