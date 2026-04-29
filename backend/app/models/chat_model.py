from pydantic import BaseModel
from typing import List, Dict, Optional


class DocumentChatRequest(BaseModel):
    document_id: str
    message: str
    history: List[Dict] = []
    session_id: Optional[int] = None