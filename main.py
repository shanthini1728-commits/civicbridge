import json, os
from pathlib import Path
from typing import Literal
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

KB = json.loads((Path(__file__).parent / "knowledge.json").read_text(encoding="utf-8"))
app = FastAPI(title="CivicBridge AI")
app.add_middleware(CORSMiddleware, allow_origins=[os.getenv("ALLOWED_ORIGIN", "http://localhost:5173")],
                   allow_methods=["POST"], allow_headers=["Content-Type"])

class Report(BaseModel):
    description: str = Field(min_length=10, max_length=1000)
    location: str = Field(min_length=3, max_length=200)
    language: Literal["en", "ta"] = "en"

@app.post("/api/analyze")
def analyze(r: Report):
    text = r.description.lower()
    scores = {k: sum(w in text for w in v["keywords"]) for k, v in KB.items()}
    key = max(scores, key=scores.get)
    if not scores[key]:
        raise HTTPException(422, "Could not identify the issue. Mention a streetlight, garbage or road damage.")
    item = KB[key]
    title = item[r.language]
    if r.language == "ta":
        draft = f"பொருள்: {title}\n\nஐயா/அம்மா,\n\nஇடம்: {r.location}\n{r.description}\n\nதயவுசெய்து நடவடிக்கை எடுக்கவும்.\n\nநன்றி."
    else:
        draft = f"Subject: {title}\n\nDear Sir or Madam,\n\nLocation: {r.location}\n{r.description}\n\nPlease inspect this and take action.\n\nThank you."
    return {"title": title, "channel": item["channel"], "source": item["source"], "checked": item["checked"], "draft": draft}
