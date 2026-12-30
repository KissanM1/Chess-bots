async function generateBoard(fen) {
    const board = document.getElementById("board");
    const files = "abcdefgh";
    const position = fen.split("/", 8);
    const moves = await getMoves();
    const moveMatrix = parseMoves(moves.moves);

    const map = {
        "r" : "./images/black-rook.JPG",
        "n" : "./images/black-knight.JPG",
        "b" : "./images/black-bishop.JPG",
        "q" : "./images/black-queen.JPG",
        "k" : "./images/black-king.JPG",
        "p" : "./images/black-pawn.JPG",
        "R" : "./images/white-rook.JPG",
        "N" : "./images/white-knight.JPG",
        "B" : "./images/white-bishop.JPG",
        "Q" : "./images/white-queen.JPG",
        "K" : "./images/white-king.JPG",
        "P" : "./images/white-pawn.JPG",
    }

    board.replaceChildren();
    let selected = null;

    for (let i = 8; i > 0; i--) { 
        const row = document.createElement("div");
        const positionRow = position[8 - i];
        row.id = "row" + i;
        row.classList.add("row");
        for (let j = 0; j < 8; j++) {
            const square = document.createElement("div");
            square.id = files[j] + i;

            const colour = ((i + j + 1) % 2 === 0) ? "light" : "dark";
            const piecePos = squareToIndex(square.id);
            const pieceMoves = moveMatrix[piecePos[0]][piecePos[1]];
            
            if (!(positionRow[j] === "-")) {
                let imgRef = map[positionRow[j]];
                let img = document.createElement("img");
                img.src = imgRef;
                square.appendChild(img);
            }

            square.classList.add("square")
            square.classList.add(colour);
            square.addEventListener("click", async () => {
                if (selected && square.classList.contains("highlighted")) {
                    let move = selected + square.id;
                    const rowOfSquare = (8 - (square.id)[1])
                    const piece = position[(8 - selected[1])][squareToColumn(selected)];
                    console.log(rowOfSquare, piece);
                    if (piece === 'P' && rowOfSquare === 0 || piece === 'p' && rowOfSquare === 7) {
                        move += 'q';
                    }

                    const test = await renderPlayerMove(move);
                    console.log(move, test);
                    renderAiMove();
                } else {
                    selected = square.id
                    highlight(pieceMoves);
                }

            });

            row.appendChild(square);
        }
        board.appendChild(row);
    }
}

async function fetchBoard() {
    const position = await fetch("http://127.0.0.1:8000/");
    return position.json();
}

async function makeAiMove() {
    const position = await fetch("http://127.0.0.1:8000/AiMove", {method: "POST"});
    return position.json();
}


async function getMoves() {
    const data = await fetch("http://127.0.0.1:8000/moves")
    return data.json();
}

async function makePlayerMove(uic) {
    const data = await fetch(`http://127.0.0.1:8000/PlayerMove/${uic}`, {method: "POST"});
    return data.json();
}