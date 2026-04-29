from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

from app.services.chat_generator import generate_chat_reply
from app.db.crud import (
    create_chat_session,
    save_message,
)

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    session_id: Optional[int] = None


@router.post("/chat")
async def chat(request: ChatRequest):
    session_id = request.session_id

    if not session_id:
        session_id = create_chat_session(
            title=request.message[:50]
        )

    save_message(
        session_id,
        "user",
        request.message
    )

    reply = generate_chat_reply(
        request.message
    )

    save_message(
        session_id,
        "assistant",
        reply
    )

    return {
        "session_id": session_id,
        "reply": reply
    }