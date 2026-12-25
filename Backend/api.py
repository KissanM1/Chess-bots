from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import chess
import main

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
            "moves" : main.moves}

# @api.post('/playerMove')
# def playerMove():
