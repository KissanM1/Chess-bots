from boardFunctions import getPlayerMove
import chess
import random

board = chess.Board()
player = chess.WHITE

print(board)
print()

while not board.is_game_over():
    moves = list(board.legal_moves)
    if (player == board.turn):
        board.push(getPlayerMove(moves))
    else:
        board.push(moves[random.randint(0, len(moves) - 1)])
        print(board)
    print()

print(board)
print(board.outcome())

