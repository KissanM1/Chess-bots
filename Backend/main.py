from boardFunctions import getPlayerMove
import chess
import random

board = chess.Board()
player = chess.WHITE
moves = list(board.legal_moves)
position = "rnbqkbnr/pppppppp/--------/--------/--------/--------/PPPPPPPP/RNBQKBNR"

