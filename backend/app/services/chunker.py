from langchain_text_splitters import RecursiveCharacterTextSplitter

from app.config import settings


splitter = RecursiveCharacterTextSplitter(
    chunk_size=settings.CHUNK_SIZE,
    chunk_overlap=settings.CHUNK_OVERLAP
)


def create_chunks(text):
    chunks = splitter.split_text(text)
    return chunks