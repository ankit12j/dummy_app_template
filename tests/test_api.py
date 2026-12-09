from fastapi.testclient import TestClient

from app import app

client = TestClient(app)


def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_get_items():
    response = client.get("/api/items")
    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_save_estimate():
    response = client.post("/api/estimates", json={"name": "Demo", "count": 3})
    assert response.status_code == 200
    assert response.json()["saved"] is True


def test_save_estimate_rejects_bad_payload():
    response = client.post("/api/estimates", json={"name": "Demo"})
    assert response.status_code == 422
