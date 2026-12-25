async function main() {
    const info = await fetchBoard();
    const mFEN = info.position;
    const moves = info.moves;
    console.log(mFEN);
    console.log(moves);
    generateBoard(mFEN);     
}

main();

