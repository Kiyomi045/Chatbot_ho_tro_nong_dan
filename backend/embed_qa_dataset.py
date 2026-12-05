import os
import time
from dotenv import load_dotenv
from google import genai

from read_qa_dataset import documents
from init_vector_db import collection

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("Không tìm thấy GEMINI_API_KEY")

client = genai.Client(api_key=api_key)

existing_data = collection.get(include=["metadatas"])
existing_ids = set(existing_data["ids"])

print("Số lượng dữ liệu hiện có", len(existing_ids))

new_documents = [
    item for item in documents
    if str(item["id"]) not in existing_ids
]

print("Số lượng dữ liệu mới: ", len(new_documents))

if not new_documents:
    print("Không có dữ liệu mới cần embedding.")

else:
    BATCH_SIZE = 100

for i in range(0, len(new_documents), BATCH_SIZE):
    batch = new_documents[i:i + BATCH_SIZE]

    ids = [str(item["id"]) for item in batch]
    contents = [item["content"] for item in batch]
    metadatas = [item["metadata"] for item in batch]

    print(f"Đang embedding batch: {i + 1} - {i + len(batch)}")

    #tạo embedding
    response = client.models.embed_content(
        model="gemini-embedding-001",
        contents=contents,
        config={
            "task_type": "RETRIEVAL_DOCUMENT"
        }
    )

    embeddings = [
        embedding.values
        for embedding in response.embeddings
    ]

    collection.upsert(
        ids = ids,
        embeddings=embeddings,
        documents=contents,
        metadatas=metadatas
    )

    #Nghỉ giữa các lần gọi API
    if i + BATCH_SIZE < len(new_documents):
        time.sleep(2)

print("Số lượng bản ghi: ", collection.count())