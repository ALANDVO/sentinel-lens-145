"""sentinel-lens-145 FastAPI application"""

from fastapi import FastAPI
from .routes.oauth import router as oauth_router
from .routes.status import router as status_router

app = FastAPI(
    title="sentinel-lens-145 MCP Backend",
    description="Local-first desktop workspace for persistent AI teammates",
    version="0.1.0",
)

# Include routers
app.include_router(oauth_router)
app.include_router(status_router)


@app.get("/")
async def root() -> dict:
    """Root endpoint."""
    return {"message": "sentinel-lens-145 backend", "version": "0.1.0"}


@app.get("/health")
async def api_health() -> dict:
    """API health check."""
    return {"status": "healthy", "service": "sentinel-lens-145-backend"}
