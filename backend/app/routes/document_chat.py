from fastapi import APIRouter, Header

from app.auth import decode_token
from app.models.chat_model import (
    DocumentChatRequest
)
from app.services.document_chat_generator import (
    generate_document_chat_reply
)
from app.db.crud import (
    create_chat_session,
    save_message,
    get_document_sessions,
    get_session_messages
)

router = APIRouter()


def get_user_id(authorization):
    if not authorization:
        return None

    token = authorization.replace(
        "Bearer ",
        ""
    )

    payload = decode_token(token)

    if not payload:
        return None

    return payload["user_id"]


@router.get("/document-chat-history/{document_id}")
async def document_chat_history(
    document_id: int,
    authorization: str = Header(None)
):
    user_id = get_user_id(
        authorization
    )

    if not user_id:
        return {"sessions": []}

    sessions = get_document_sessions(
        document_id,
        user_id
    )

    return {
        "sessions": [
            {
                "id": s.id,
                "title": s.title
            }
            for s in sessions
        ]
    }


@router.get("/document-chat-messages/{session_id}")
async def document_chat_messages(
    session_id: int
):
    messages = get_session_messages(
        session_id
    )

    return {
        "messages": messages
    }


@router.post("/chat-with-doc")
async def chat_with_doc(
    request: DocumentChatRequest,
    authorization: str = Header(None)
):
    user_id = get_user_id(
        authorization
    )

    if not user_id:
        return {
            "reply": "Unauthorized"
        }

    doc_id = int(request.document_id)

    session_id = request.session_id

    if not session_id:
        session_id = create_chat_session(
            title=request.message[:50],
            document_id=doc_id,
            user_id=user_id
        )

    save_message(
        session_id,
        "user",
        request.message
    )

    reply = generate_document_chat_reply(
        request.document_id,
        request.message,
        request.history,
        user_id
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