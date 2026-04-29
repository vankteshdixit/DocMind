from app.db.connection import SessionLocal
from app.db.models import (
    ChatSession,
    Message,
    Document
)


def create_chat_session(
    title,
    document_id=None,
    user_id=None
):
    db = SessionLocal()

    try:
        session = ChatSession(
            title=title,
            document_id=document_id,
            user_id=user_id
        )

        db.add(session)
        db.commit()
        db.refresh(session)

        return session.id

    finally:
        db.close()


def save_message(
    session_id,
    role,
    content
):
    db = SessionLocal()

    try:
        message = Message(
            session_id=session_id,
            role=role,
            content=content
        )

        db.add(message)
        db.commit()

    finally:
        db.close()


def get_session_messages(
    session_id
):
    db = SessionLocal()

    try:
        messages = (
            db.query(Message)
            .filter(
                Message.session_id == session_id
            )
            .order_by(
                Message.created_at
            )
            .all()
        )

        return [
            {
                "role": msg.role,
                "content": msg.content
            }
            for msg in messages
        ]

    finally:
        db.close()


def get_document_sessions(
    document_id,
    user_id
):
    db = SessionLocal()

    try:
        sessions = (
            db.query(ChatSession)
            .filter(
                ChatSession.document_id == document_id
            )
            .filter(
                ChatSession.user_id == user_id
            )
            .order_by(
                ChatSession.created_at.desc()
            )
            .all()
        )

        return sessions

    finally:
        db.close()


def create_document(
    document_name,
    file_url,
    embedding_file_url,
    user_id
):
    db = SessionLocal()

    try:
        document = Document(
            user_id=user_id,
            document_name=document_name,
            file_url=file_url,
            embedding_file_url=embedding_file_url
        )

        db.add(document)
        db.commit()
        db.refresh(document)

        return document

    finally:
        db.close()


def get_all_documents(user_id):
    db = SessionLocal()

    try:
        return (
            db.query(Document)
            .filter(
                Document.user_id == user_id
            )
            .order_by(
                Document.created_at.desc()
            )
            .all()
        )

    finally:
        db.close()


def get_document_by_id(
    document_id,
    user_id
):
    db = SessionLocal()

    try:
        return (
            db.query(Document)
            .filter(
                Document.id == document_id
            )
            .filter(
                Document.user_id == user_id
            )
            .first()
        )

    finally:
        db.close()


def get_embedding_file_by_doc_id(
    document_id,
    user_id
):
    db = SessionLocal()

    try:
        document = (
            db.query(Document)
            .filter(
                Document.id == document_id
            )
            .filter(
                Document.user_id == user_id
            )
            .first()
        )

        if not document:
            return None

        return document.embedding_file_url

    finally:
        db.close()


def delete_document_db(
    document_id,
    user_id
):
    db = SessionLocal()

    try:
        document = (
            db.query(Document)
            .filter(
                Document.id == document_id
            )
            .filter(
                Document.user_id == user_id
            )
            .first()
        )

        if not document:
            return False

        db.delete(document)
        db.commit()

        return True

    finally:
        db.close()