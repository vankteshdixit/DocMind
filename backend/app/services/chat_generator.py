from openai import OpenAI
from app.config import settings


client = OpenAI(
    api_key=settings.OPENAI_API_KEY
)


def generate_chat_reply(message):
    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a helpful, professional AI assistant."
                )
            },
            {
                "role": "user",
                "content": message
            }
        ],
        temperature=0.2
    )

    return response.choices[0].message.content