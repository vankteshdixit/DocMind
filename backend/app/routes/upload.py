from fastapi import APIRouter, UploadFile, File, Header

from app.auth import decode_token
from app.services.file_manager import save_uploaded_file
from app.services.parser import extract_text_from_pdf
from app.services.text_manager import save_text
from app.services.chunker import create_chunks
from app.services.chunk_manager import save_chunks
from app.services.embedder import generate_embeddings
from app.services.embedding_manager import save_embeddings

from app.db.crud import create_document

router = APIRouter()


@router.post("/upload")
async def upload_file(
    file: UploadFile = File(...),
    authorization: str = Header(None)
):
    if not authorization:
        return {"error": "Token missing"}

    token = authorization.replace(
        "Bearer ",
        ""
    )

    payload = decode_token(token)

    if not payload:
        return {"error": "Invalid token"}

    user_id = payload["user_id"]

    saved_pdf_path = save_uploaded_file(file)

    extracted_text = extract_text_from_pdf(
        saved_pdf_path
    )

    saved_text_path = save_text(
        extracted_text,
        file.filename
    )

    chunks = create_chunks(extracted_text)

    saved_chunk_path = save_chunks(
        chunks,
        file.filename
    )

    embeddings = generate_embeddings(
        chunks
    )

    saved_embedding_path = save_embeddings(
        chunks,
        embeddings,
        file.filename
    )

    db_document = create_document(
        document_name=file.filename,
        file_url=saved_pdf_path,
        embedding_file_url=saved_embedding_path,
        user_id=user_id
    )

    return {
        "id": db_document.id,
        "message":
        "Document processed successfully"
    }