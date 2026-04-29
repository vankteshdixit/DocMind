from pathlib import Path
import json
import re

from app.config import settings


settings.CHUNK_DIR.mkdir(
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


def save_chunks(
    chunks,
    original_filename
):
    json_name = (
        safe_name(original_filename)
        + "_chunks.json"
    )

    file_path = (
        settings.CHUNK_DIR /
        json_name
    )

    chunk_data = []

    for index, chunk in enumerate(
        chunks,
        start=1
    ):
        chunk_data.append({
            "chunk_id": index,
            "content": chunk
        })

    with open(
        file_path,
        "w",
        encoding="utf-8"
    ) as f:
        json.dump(
            chunk_data,
            f,
            indent=4,
            ensure_ascii=False
        )

    return str(file_path)