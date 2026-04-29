from openai import OpenAI

from app.config import settings


client = OpenAI(
    api_key=settings.OPENAI_API_KEY
)


def generate_answer(question, retrieved_chunks):
    context = "\n\n".join(
        [chunk["content"] for chunk in retrieved_chunks]
    )

    prompt = f"""
You are a document question-answering assistant.

Answer ONLY using the provided context.

If answer is not present, say:
"I couldn't find that in the document."

Context:
{context}

Question:
{question}

Answer:
"""

    response = client.chat.completions.create(
        model=settings.LLM_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0
    )

    return response.choices[0].message.content