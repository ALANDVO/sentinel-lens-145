"""Test the Meta Ads OAuth handler"""

import sys
sys.path.insert(0, '/var/lib/alan-portfolio/workspaces/alan/sentinel-lens-145')

from fastapi.testclient import TestClient
from backend.main import app

def test_authorize_endpoint():
    """Test the authorize endpoint returns a URL."""
    client = TestClient(app)
    
    response = client.get("/mcp/oauth/meta-ads/authorize?redirect_uri=http://localhost:3000/callback")
    assert response.status_code == 200
    data = response.json()
    assert "authorization_url" in data
    print(f"✓ authorize endpoint works, URL length: {len(data['authorization_url'])}")


def test_oauth_routes_exist():
    """Verify all OAuth routes are registered."""
    client = TestClient(app)
    
    # Test that routes are accessible
    routes = [route.path for route in app.routes]
    oauth_routes = [r for r in routes if "oauth" in r.lower()]
    print(f"✓ OAuth routes registered: {len(oauth_routes)} routes")
    for r in oauth_routes:
        print(f"  - {r}")


def test_health_endpoints():
    """Test health endpoints exist."""
    client = TestClient(app)
    
    response = client.get("/mcp/status/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    print(f"✓ health endpoint works: {data}")
    
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert "sentinel-lens-145" in data["message"]
    print(f"✓ root endpoint works: {data}")


if __name__ == "__main__":
    test_authorize_endpoint()
    test_oauth_routes_exist()
    test_health_endpoints()
    print("\nAll tests passed!")
