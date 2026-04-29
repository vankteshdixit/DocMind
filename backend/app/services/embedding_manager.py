from pathlib import Path
import json
import re

from app.config import settings


settings.EMBEDDING_DIR.mkdir(
    parents=True,
    exist_ok=True
)


def safe_name(filename):
    name = Path(filename).stem

    return re.sub(
        r"[^a-zA-Z0-9_-]",
        "_",
        name
    )


def save_embeddings(
    chunks,
    embeddings,
    original_filename
):
    json_name = (
        safe_name(original_filename)
        + "_embeddings.json"
    )

    file_path = (
        settings.EMBEDDING_DIR /
        json_name
    )

    embedding_data = []

    for index, (
        chunk,
        vector
    ) in enumerate(
        zip(chunks, embeddings),
        start=1
    ):
        embedding_data.append({
            "chunk_id": index,
            "content": chunk,
            "embedding": vector
        })

    with open(
        file_path,
        "w",
        encoding="utf-8"
    ) as f:
        json.dump(
            embedding_data,
            f,
            indent=4,
            ensure_ascii=False
        )

    return str(file_path)