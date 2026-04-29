from fastapi import FastAPI
from app.routes.health import router as health_router
from app.routes.upload import router as upload_router
from app.routes.ask import router as ask_router
from app.routes.document import router as document_router
from app.routes.chat import router as chat_router
from app.routes.document_chat import router as document_chat_router
from app.routes.auth import router as auth_router

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(upload_router)
app.include_router(ask_router)
app.include_router(document_router)
app.include_router(chat_router)
app.include_router(document_chat_router)
app.include_router(auth_router)

@app.get("/")
def home():
    return {
        "message": "Backend is running"
    }