async function main() {
    const info = await fetchBoard();
    const mFEN = info.position;
    const moves = info.moves;
    const gameOver = info.gameOver;
    generateBoard(mFEN);     
}

async function renderAiMove() {
    const info = await makeAiMove();
    const mFEN = info.position;
    const moves = info.moves;
    const gameOver = info.gameOver;
    generateBoard(mFEN);  

    if (gameOver) {
        const button = document.getElementById("aiMove");
        button.disabled = true;
    }
}


main();

