async function main() {
    const mFEN = (await fetchBoard()).position;
    console.log(mFEN)
    generateBoard(mFEN);     
}

main();

