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

print(mFEN("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"))