from boardFunctions import getPlayerMove
import chess
import random

board = chess.Board()
moves = list(board.legal_moves)
position = "rnbqkbnr/pppppppp/--------/--------/--------/--------/PPPPPPPP/RNBQKBNR"
player = chess.WHITE



