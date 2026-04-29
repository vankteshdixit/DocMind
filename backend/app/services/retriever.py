import json
from sklearn.metrics.pairwise import cosine_similarity

from app.services.embedder import model
from app.config import settings


def retrieve_relevant_chunks(
    question,
    embedding_file,
    top_k=settings.TOP_K_RESULTS
):
    with open(embedding_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    question_embedding = model.encode([question])

    similarities = []

    for item in data:
        score = cosine_similarity(
            question_embedding,
            [item["embedding"]]
        )[0][0]

        similarities.append({
            "content": item["content"],
            "score": float(score)
        })

    similarities.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    return similarities[:top_k]