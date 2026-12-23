const board = document.getElementById("board");
const files = "abcdefgh";


for (let i = 8; i > 0; i--) { 
    const row = document.createElement("div");
    row.id = "row" + i;
    row.classList.add("row");
    for (let j = 0; j < 8; j++) {
        const square = document.createElement("div");
        const colour = ((i + j + 1) % 2 === 0) ? "light" : "dark";
        let pieceColour = "none";
        let piece = "none";

        if (i === 7 || i === 8) {
            pieceColour = "black";
        } else if (i === 1 || i === 2) {
            pieceColour = "white";
        } 

        if (i === 1 || i === 8  || i === 2 || i === 7) {
            if (i == 2 || i == 7) {
                piece = "pawn"
            } else if (files[j] === "a" || files[j] === "h") {
                piece = "rook";
            } else if (files[j] === "b" || files[j] === "g") {
                piece = "knight";
            } else if (files[j] === "c" || files[j] === "f") {
                piece = "bishop";
            } else if (files[j] === "d") {
                piece = "queen";
            } else {
                piece = "king";
            }

            let imgRef = "./images/" + pieceColour + "-" + piece + ".JPG";
            let img = document.createElement("img");
            img.src = imgRef;
            square.appendChild(img);
        }
    
        square.id = files[j] + i;
        square.classList.add("square")
        square.classList.add(colour);
        square.classList.add(pieceColour);
        square.classList.add(piece);
        row.appendChild(square);
    }
    board.appendChild(row);
}

