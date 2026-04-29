# import os
# from pathlib import Path
# from dotenv import load_dotenv

# load_dotenv()


# class Settings:
#     APP_NAME = "RAG Document Assistant"
#     APP_VERSION = "1.0.0"

#     OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

#     DATABASE_URL: str

#     EMBEDDING_MODEL = "all-MiniLM-L6-v2"
#     LLM_MODEL = "gpt-4.1-mini"

#     CHUNK_SIZE = 800
#     CHUNK_OVERLAP = 150
#     TOP_K_RESULTS = 3

#     STORAGE_DIR = Path("storage")
#     UPLOAD_DIR = STORAGE_DIR / "uploads"
#     PROCESSED_DIR = STORAGE_DIR / "processed"
#     CHUNK_DIR = STORAGE_DIR / "chunks"
#     EMBEDDING_DIR = STORAGE_DIR / "embeddings"
#     TEMP_DIR = STORAGE_DIR / "temp"


# settings = Settings()

# import os
# from pathlib import Path
# from dotenv import load_dotenv

# load_dotenv()


# class Settings:
#     APP_NAME = "RAG Document Assistant"
#     APP_VERSION = "1.0.0"

#     OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
#     DATABASE_URL = os.getenv("DATABASE_URL")

#     EMBEDDING_MODEL = "all-MiniLM-L6-v2"
#     LLM_MODEL = "gpt-4.1-mini"

#     CHUNK_SIZE = 800
#     CHUNK_OVERLAP = 150
#     TOP_K_RESULTS = 3

#     STORAGE_DIR = Path("storage")
#     UPLOAD_DIR = STORAGE_DIR / "uploads"
#     PROCESSED_DIR = STORAGE_DIR / "processed"
#     CHUNK_DIR = STORAGE_DIR / "chunks"
#     EMBEDDING_DIR = STORAGE_DIR / "embeddings"
#     TEMP_DIR = STORAGE_DIR / "temp"


# settings = Settings()

import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()


class Settings:
    APP_NAME = "RAG Document Assistant"
    APP_VERSION = "1.0.0"

    OPENAI_API_KEY = os.getenv(
        "OPENAI_API_KEY"
    )

    DATABASE_URL = os.getenv(
        "DATABASE_URL"
    )

    JWT_SECRET_KEY = os.getenv(
        "JWT_SECRET_KEY"
    )

    EMBEDDING_MODEL = "all-MiniLM-L6-v2"
    LLM_MODEL = "gpt-4.1-mini"

    CHUNK_SIZE = 800
    CHUNK_OVERLAP = 150
    TOP_K_RESULTS = 3

    STORAGE_DIR = Path("storage")
    UPLOAD_DIR = STORAGE_DIR / "uploads"
    PROCESSED_DIR = STORAGE_DIR / "processed"
    CHUNK_DIR = STORAGE_DIR / "chunks"
    EMBEDDING_DIR = STORAGE_DIR / "embeddings"
    TEMP_DIR = STORAGE_DIR / "temp"


settings = Settings()