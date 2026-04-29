from openai import OpenAI

from app.config import settings
from app.db.crud import get_embedding_file_by_doc_id
from app.services.retriever import (
    retrieve_relevant_chunks
)


client = OpenAI(
    api_key=settings.OPENAI_API_KEY
)


def generate_document_chat_reply(
    document_id,
    message,
    history,
    user_id
):
    # validate id
    if document_id is None:
        return "Document id missing."

    document_id = str(
        document_id
    ).strip()

    if not document_id:
        return "Document id missing."

    # supports:
    # 7
    # doc_007
    try:
        if "_" in document_id:
            db_id = int(
                document_id.split("_")[-1]
            )
        else:
            db_id = int(
                document_id
            )

    except ValueError:
        return (
            f"Invalid document id: "
            f"{document_id}"
        )

    # ownership-safe lookup
    embedding_file = (
        get_embedding_file_by_doc_id(
            db_id,
            user_id
        )
    )

    if not embedding_file:
        return (
            "Document not found "
            "or access denied."
        )

    # retrieve relevant chunks
    chunks = retrieve_relevant_chunks(
        message,
        embedding_file
    )

    if not chunks:
        return (
            "I couldn't find anything "
            "relevant in the document."
        )

    context = "\n\n".join(
        chunk["content"]
        for chunk in chunks
    )

    # build recent conversation
    conversation = ""

    for msg in history[-10:]:
        role = msg.get(
            "role",
            "user"
        )

        content = msg.get(
            "content",
            ""
        )

        conversation += (
            f"{role}: {content}\n"
        )

    prompt = f"""
You are a helpful AI document assistant.

Answer ONLY from:
1) retrieved document context
2) previous conversation

If answer is not found in document,
say:
"I couldn't find that in the document."

Document context:
{context}

Conversation:
{conversation}

User:
{message}

Answer:
"""

    response = (
        client.chat.completions.create(
            model=settings.LLM_MODEL,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.2
        )
    )

    return (
        response
        .choices[0]
        .message
        .content
    )