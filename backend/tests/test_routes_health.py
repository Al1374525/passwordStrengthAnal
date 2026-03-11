def test_health_returns_ok(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.get_json()
    assert data == {"status": "ok"}


def test_health_returns_json_content_type(client):
    response = client.get("/api/health")
    assert response.content_type == "application/json"
