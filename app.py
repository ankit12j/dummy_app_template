import os

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI(title="Dummy App")

ITEMS = [{"id": 1, "name": "Sample Item", "value": 10}]


class EstimateRequest(BaseModel):
    name: str
    count: int


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/items")
def get_items():
    return ITEMS


@app.post("/api/estimates")
def save_estimate(req: EstimateRequest):
    return {"saved": True, "data": req.model_dump()}


DIST_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dist")
if os.path.isdir(DIST_DIR):
    app.mount("/", StaticFiles(directory=DIST_DIR, html=True), name="static")
