from fastapi import APIRouter
from pydantic import BaseModel

from app.services.document_registry import get_embedding_file
from app.services.retriever import retrieve_relevant_chunks
from app.services.generator import generate_answer

router = APIRouter()


class AskRequest(BaseModel):
    document_id: str
    question: str


@router.post("/ask")
async def ask_question(request: AskRequest):
    embedding_file = get_embedding_file(request.document_id)

    if not embedding_file:
        return {
            "error": "Document not found"
        }

    results = retrieve_relevant_chunks(
        request.question,
        embedding_file
    )

    answer = generate_answer(
        request.question,
        results
    )

    return {
        "document_id": request.document_id,
        "question": request.question,
        "answer": answer,
        "sources": results
    }