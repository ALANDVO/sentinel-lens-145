"""MCP status routes for sentinel-lens-145"""

from fastapi import APIRouter

router = APIRouter(prefix="/mcp/status", tags=["mcp-status"])


@router.get("/health")
async def health_check() -> dict:
    """Simple health check endpoint."""
    return {"status": "ok", "service": "sentinel-lens-145-backend"}


@router.get("/caps")
async def capabilities() -> dict:
    """Return supported MCP capabilities."""
    return {
        "supported_protocols": ["oauth2", "token-exchange"],
        "oauth_providers": ["facebookads", "google", "figma"],
        "max_concurrent_connections": 10,
    }
