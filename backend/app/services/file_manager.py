import re
import shutil
from datetime import datetime
from pathlib import Path

from app.config import settings


settings.UPLOAD_DIR.mkdir(
    parents=True,
    exist_ok=True
)


def clean_filename(filename):
    stem = Path(filename).stem
    suffix = Path(filename).suffix

    stem = re.sub(
        r"[^a-zA-Z0-9_-]",
        "_",
        stem
    )

    return f"{stem}{suffix}"


def save_uploaded_file(file):
    clean_name = clean_filename(
        file.filename
    )

    timestamp = datetime.now().strftime(
        "%Y%m%d_%H%M%S"
    )

    unique_name = (
        f"{timestamp}_{clean_name}"
    )

    file_path = (
        settings.UPLOAD_DIR /
        unique_name
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    return str(file_path)