import chess
import random

board = chess.Board()

while not board.is_game_over():
    moves = list(board.legal_moves)
    move = moves[random.randint(0, len(moves) - 1)]
    board.push(move)
    print(board)
    print()

print(board.outcome())
