import json
from datetime import datetime
from pathlib import Path

from app.config import settings


REGISTRY_FILE = settings.STORAGE_DIR / "documents.json"


def _load_registry():
    if not REGISTRY_FILE.exists():
        return []

    with open(REGISTRY_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def _save_registry(data):
    with open(REGISTRY_FILE, "w", encoding="utf-8") as f:
        json.dump(
            data,
            f,
            indent=4,
            ensure_ascii=False
        )


def register_document(
    filename,
    pdf_path,
    text_path,
    chunk_path,
    embedding_path
):
    registry = _load_registry()

    document_id = f"doc_{len(registry)+1:03}"

    document = {
        "document_id": document_id,
        "filename": filename,
        "pdf_path": pdf_path,
        "text_path": text_path,
        "chunk_path": chunk_path,
        "embedding_path": embedding_path,
        "uploaded_at": datetime.now().isoformat()
    }

    registry.append(document)

    _save_registry(registry)

    return document


def list_documents():
    return _load_registry()


def get_document(document_id):
    registry = _load_registry()

    for doc in registry:
        if doc["document_id"] == document_id:
            return doc

    return None


def get_embedding_file(document_id):
    document = get_document(document_id)

    if document:
        return document["embedding_path"]

    return None

def delete_document(document_id):
    registry = _load_registry()

    document = None

    for doc in registry:
        if doc["document_id"] == document_id:
            document = doc
            break

    if not document:
        return None

    files_to_delete = [
        document.get("pdf_path"),
        document.get("text_path"),
        document.get("chunk_path"),
        document.get("embedding_path"),
        document.get("embedding_file")
    ]

    for file_path in files_to_delete:
        if not file_path:
            continue

        path = Path(file_path)

        if path.exists():
            path.unlink()

    updated_registry = [
        doc for doc in registry
        if doc["document_id"] != document_id
    ]

    _save_registry(updated_registry)

    return document