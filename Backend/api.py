from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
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
