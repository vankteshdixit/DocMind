from pathlib import Path
import re

from app.config import settings


settings.PROCESSED_DIR.mkdir(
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


def save_text(
    content,
    original_filename
):
    txt_name = (
        safe_name(original_filename)
        + ".txt"
    )

    file_path = (
        settings.PROCESSED_DIR /
        txt_name
    )

    with open(
        file_path,
        "w",
        encoding="utf-8"
    ) as f:
        f.write(content)

    return str(file_path)