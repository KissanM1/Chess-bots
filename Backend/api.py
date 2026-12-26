from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import chess
import main
import boardFunctions
import aiFunctions


api = FastAPI()
api.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

@api.get('/')
def getCurrentPosition():
    return {"position" : main.position,
            "moves"    : main.moves}

@api.get('/moves')
def getMoves():
    moveUCIoutput = boardFunctions.getMovesUCI(main.moves)
    return { "moves" : moveUCIoutput }

@api.post('/AiMove') 
def AiMove():
    if (main.board.is_game_over()):
        return {"position" : main.position,
                "moves"    : main.moves,
                "gameOver": True}
    main.board.push(aiFunctions.getRandMove(main.moves))
    main.moves = list(main.board.legal_moves)
    main.position = boardFunctions.mFEN(main.board.fen())

    return {"position" : main.position,
            "moves"    : main.moves,
            "gameOver": main.board.is_game_over()}

@api.post('/PlayerMove/{uic}')
def playerMove(uic):
    valid = True
    try:
        playerMove = chess.Move.from_uci(uic)
    except ValueError:
        playerMove = None

    if (playerMove not in main.moves):
        valid = False
    else:
        main.board.push(playerMove)
        main.moves = list(main.board.legal_moves)
        main.position = boardFunctions.mFEN(main.board.fen())
    
    return {"position" : main.position,
            "moves"    : main.moves,
            "valid"    : valid}


