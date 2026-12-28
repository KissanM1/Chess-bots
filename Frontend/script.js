async function main() {
    const info = await fetchBoard();
    const mFEN = info.position;
    generateBoard(mFEN);     
}

async function renderAiMove() {
    const info = await makeAiMove();
    const mFEN = info.position;
    const movesUCIinfo = await getMoves();
    const movesUCI = movesUCIinfo.moves;
    const gameOver = info.gameOver;
    generateBoard(mFEN);  
    console.log(movesUCI);

    if (gameOver) {
        const button = document.getElementById("aiMove");
        button.disabled = true;
    }
}

async function renderPlayerMove() {
    const uci = document.getElementById("playerMove").value;

    const data = await makePlayerMove(uci);
    const valid = data.valid;
    const gameOver = data.gameOver;
    if (valid) {
        const mFEN = data.position;
        generateBoard(mFEN);  
    }
    if (gameOver) {
        const button = document.getElementById("aiMove");
        button.disabled = true;
    }
}

main();

