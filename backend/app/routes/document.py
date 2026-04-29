from fastapi import APIRouter, Header
import os

from app.auth import decode_token
from app.db.crud import (
    get_all_documents,
    get_document_by_id,
    delete_document_db,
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


@router.get("/documents")
async def get_documents(
    authorization: str = Header(None)
):
    user_id = get_user_id(
        authorization
    )

    if not user_id:
        return {"error": "Unauthorized"}

    docs = get_all_documents(user_id)

    documents = []

    for doc in docs:
        documents.append({
            "id": doc.id,
            "document": doc.document_name,
            "created_at":
            doc.created_at.isoformat()
        })

    return {
        "count": len(documents),
        "documents": documents
    }


@router.delete("/documents/{document_id}")
async def remove_document(
    document_id: int,
    authorization: str = Header(None)
):
    user_id = get_user_id(
        authorization
    )

    if not user_id:
        return {"error": "Unauthorized"}

    doc = get_document_by_id(
        document_id,
        user_id
    )

    if not doc:
        return {
            "error": "Document not found"
        }

    files = [
        doc.file_url,
        doc.embedding_file_url
    ]

    for path in files:
        if path and os.path.exists(path):
            os.remove(path)

    delete_document_db(
        document_id,
        user_id
    )

    return {
        "message":
        "Document deleted successfully"
    }