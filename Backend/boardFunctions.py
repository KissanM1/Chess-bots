import chess

def mFEN(fen):
    output = ''
    files = {'r', 'n', 'b', 'q', 'k', 'p', '/'}
    reducedFEN = fen.split()[0]
    for letter in reducedFEN:
        if letter.lower() in files: 
            output += letter
        else:
            output += '-'*(int(letter))

    return output

def getPlayerMove(moves):
    for move in moves:
        print(move.uci())
    print()
    try:
        playerMove = chess.Move.from_uci(input("Your move: "))
    except ValueError:
        playerMove = None

    if (playerMove not in moves):
        print("Invalid move. Try again.")
        return getPlayerMove(moves)
    
    return playerMove

print(mFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"))