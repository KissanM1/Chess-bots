
function parseMoves(moves) {
    let boardMoves = [];

    for (let i = 0; i < 8; i++) {
        let row = [];
        for (let j = 0; j < 8; j++) {
            row.push([]);
        }
        boardMoves.push(row);
    }

    const letterMap = {
        'a' : 0,
        'b' : 1,
        'c' : 2,
        'd' : 3,
        'e' : 4,
        'f' : 5,
        'g' : 6,
        'h' : 7,
    }

    for (const move of moves) {
        boardMoves[move[1] - 1][letterMap[move[0]]].push(move[2] + move[3]);
    }

    return boardMoves;
}

function squareToIndex(square) {
    const letterMap = {
        'a' : 0,
        'b' : 1,
        'c' : 2,
        'd' : 3,
        'e' : 4,
        'f' : 5,
        'g' : 6,
        'h' : 7,
    }
    return [Number(square[1]) - 1, letterMap[square[0]]]; 
}

function squareToColumn(square) {
    const letterMap = {
        'a' : 0,
        'b' : 1,
        'c' : 2,
        'd' : 3,
        'e' : 4,
        'f' : 5,
        'g' : 6,
        'h' : 7,
    }
    return letterMap[square[0]];
}

function highlight(ids) {
    const board = document.getElementById("board");

    for (const row of board.children) {
        for (const square of row.children) {
            square.classList.remove("highlighted")
        }
    }

    for (const id of ids) {
        const square = document.getElementById(id);
        square.classList.add("highlighted")
    }
}