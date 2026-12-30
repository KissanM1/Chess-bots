async function main() {
    const info = await fetchBoard();
    const mFEN = info.position;
    generateBoard(mFEN);     
}

async function renderAiMove() {
    const info = await makeAiMove();
    const mFEN = info.position;
    const gameOver = info.gameOver;
    generateBoard(mFEN);  

    if (gameOver) {
        console.log("Game Over");
    }
}

async function renderPlayerMove(uci) {
    const data = await makePlayerMove(uci);
    const valid = data.valid;
    const gameOver = data.gameOver;
    if (valid) {
        const mFEN = data.position;
        generateBoard(mFEN);  
    }
    if (gameOver) {
        console.log("Game Over");
    }

    return valid;
}

main();

