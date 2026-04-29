# DocMind – AI Document Assistant

DocMind is a full-stack AI-powered document assistant that allows users to upload PDF documents, process them into embeddings, and interact with them through contextual chat.

The platform supports:

- Secure user authentication
- PDF upload and parsing
- Semantic search using embeddings
- Context-aware AI answers
- Persistent document-specific chat history
- Multiple chat sessions per document
- Multi-user document isolation

---

# Features

## Authentication
- User Signup
- User Login
- JWT Authentication
- Protected Routes
- User Profile (/me)

## Document Processing
- Upload PDF documents
- Extract text from PDF
- Split text into chunks
- Generate embeddings
- Store embeddings
- Save metadata in PostgreSQL

## AI Chat
- Ask questions from uploaded PDF
- Retrieval-Augmented Generation (RAG)
- Context-aware answers
- Multi-turn conversation memory
- Persistent chat sessions

## Document Management
- List uploaded documents
- Delete documents
- User-specific document visibility
- Secure document access

## Chat Sessions
- Create new chat
- Resume old chat
- Multiple chat threads per document
- Chat history stored in PostgreSQL

---

# Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Backend
- FastAPI
- Python
- SQLAlchemy
- Pydantic
- JWT Authentication

## Database
- PostgreSQL

## AI / ML
- OpenAI API
- Embedding generation
- Semantic retrieval
- Retrieval-Augmented Generation (RAG)

---

# Project Architecture

Frontend → API → Backend → Processing → Database → AI → Response

---

# Flow

## 1. Authentication Flow

User Signup/Login

↓

Backend validates credentials

↓

JWT token generated

↓

Token stored in browser localStorage

↓

Axios interceptor attaches token to every request

↓

Authenticated API access


---

## 2. Upload Flow

User uploads PDF

↓

FastAPI receives file

↓

Save PDF in storage/uploads

↓

Extract text from PDF

↓

Save extracted text

↓

Chunk text into smaller blocks

↓

Generate embeddings

↓

Save embeddings

↓

Save document metadata in PostgreSQL

↓

Document visible in Documents page


---

## 3. Ask AI Flow

User opens document

↓

Document ID passed through route

↓

User asks question

↓

Backend loads document embedding file

↓

Retriever finds relevant chunks

↓

Context built from chunks

↓

Conversation history appended

↓

Prompt sent to OpenAI

↓

LLM generates grounded answer

↓

Answer returned

↓

Chat stored in PostgreSQL


---

## 4. Chat History Flow

Open document

↓

Load previous sessions

↓

Select old session OR create new chat

↓

Load old messages

↓

Continue conversation

↓

Messages persist in database


---

## 5. Delete Flow

User clicks delete

↓

Backend verifies ownership

↓

Delete PDF

↓

Delete embeddings

↓

Delete database record

↓

Refresh documents list


---

# Database Schema

## users
- id
- name
- email
- password_hash
- created_at

## documents
- id
- user_id
- document_name
- file_url
- embedding_file_url
- created_at

## chat_sessions
- id
- user_id
- document_id
- title
- created_at

## messages
- id
- session_id
- role
- content
- created_at

---

# API Endpoints

## Auth
POST /signup  
POST /login  
GET /me

## Upload
POST /upload

## Documents
GET /documents  
GET /documents/{id}  
DELETE /documents/{id}

## Chat
POST /chat  
POST /chat-with-doc  
GET /document-chat-history/{document_id}  
GET /document-chat-messages/{session_id}

---

# Installation

## Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# Environment Variables

Create `.env`:

```env
OPENAI_API_KEY=your_key
JWT_SECRET_KEY=your_secret
DATABASE_URL=your_postgres_url
LLM_MODEL=gpt-4o-mini
```

---

# Future Scope
- Citation highlighting
- PDF viewer
- Shared documents
- Team collaboration
- Export summaries
- Voice assistant
- Admin dashboard

---

Flow
User logs in → JWT token generated → User uploads PDF → PDF parsed → Text chunked → Embeddings generated → Saved in PostgreSQL → User asks question → Retriever finds relevant chunks → Context sent to OpenAI →Answer generated → Conversation stored → User can reopen previous chats

# Author
Venkatesh Dixit
