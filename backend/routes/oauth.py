"""MCP OAuth handler for sentinel-lens-145

Handles OAuth flows for MCP apps including Meta Ads (Facebook) integration.
Detects 'app_inactive' errors from Facebook OAuth and provides graceful fallback.
"""

from fastapi import APIRouter, Request, HTTPException
from fastapi.responses import JSONResponse
import httpx
import asyncio
import time

router = APIRouter(prefix="/mcp/oauth", tags=["mcp-oauth"])

# Facebook Meta Ads OAuth configuration
META_ADS_CLIENT_ID = "1479376854168579"
META_AUTH_BASE = "https://www.facebook.com/v27.0/dialog/oauth"
META_TOKEN_URL = "https://graph.facebook.com/v27.0/oauth/access_token"

# Exponential backoff settings
MAX_RETRIES = 3
BASE_DELAY = 1.0  # seconds


async def fetch_meta_ads_token(code: str, redirect_uri: str) -> dict:
    """Exchange authorization code for Meta Ads access token.
    
    Handles 'app_inactive' errors gracefully with retry and user-facing messaging.
    """
    async with httpx.AsyncClient() as client:
        for attempt in range(MAX_RETRIES):
            try:
                response = await client.get(
                    META_TOKEN_URL,
                    params={
                        "client_id": META_ADS_CLIENT_ID,
                        "redirect_uri": redirect_uri,
                        "code": code,
                        "access_token": "1",  # Facebook may ignore this but some clients send it
                    },
                    timeout=30.0,
                )
                
                if response.status_code == 400:
                    error_data = response.json()
                    error_msg = error_data.get("error", {}).get("message", "")
                    
                    # Handle 'app_inactive' error specifically
                    if "inativo" in error_msg.lower() or "inactive" in error_msg.lower():
                        if attempt < MAX_RETRIES - 1:
                            delay = BASE_DELAY * (2 ** attempt)
                            await asyncio.sleep(delay)
                            continue
                        # Return structured error for frontend to display
                        return {
                            "error": "app_inactive",
                            "message": "This app is not currently accessible. The developer is aware of the issue. "
                                       "Try again later or use a different method.",
                            "retryable": False,
                            "facebook_error": error_data,
                        }
                
                if response.status_code == 200:
                    token_data = response.json()
                    return {
                        "error": None,
                        "data": token_data,
                        "retryable": False,
                    }
                
                # Other errors
                return {
                    "error": "oauth_error",
                    "message": f"OAuth error: {response.status_code}",
                    "retryable": attempt < MAX_RETRIES - 1,
                }
                
            except httpx.HTTPError as e:
                if attempt < MAX_RETRIES - 1:
                    delay = BASE_DELAY * (2 ** attempt)
                    await asyncio.sleep(delay)
                    continue
                return {
                    "error": "network_error",
                    "message": f"Network error during OAuth: {str(e)}",
                    "retryable": False,
                }
        
        # Exhausted retries
        return {
            "error": "max_retries_exceeded",
            "message": "Maximum retry attempts exceeded. Please try again later.",
            "retryable": False,
        }


@router.get("/meta-ads/authorize")
async def meta_ads_authorize(redirect_uri: str = ""):
    """Initiate Meta Ads OAuth flow.
    
    Generates the Facebook OAuth URL for user authorization.
    """
    auth_url = f"{META_AUTH_BASE}?"
    auth_params = {
        "client_id": META_ADS_CLIENT_ID,
        "redirect_uri": redirect_uri,
        "scope": "ads_management",
        "response_type": "code",
        "state": asyncio.get_event_loop().time(),
    }
    auth_url += "&".join(f"{k}={v}" for k, v in auth_params.items())
    
    return {"authorization_url": auth_url}


@router.post("/meta-ads/callback")
async def meta_ads_callback(request: Request) -> JSONResponse:
    """Handle Meta Ads OAuth callback.
    
    Exchange authorization code for token, handling 'app_inactive' gracefully.
    """
    body = await request.json()
    code = body.get("code", "")
    redirect_uri = body.get("redirect_uri", "")
    
    if not code:
        raise HTTPException(status_code=400, detail="Missing authorization code")
    
    result = await fetch_meta_ads_token(code, redirect_uri)
    
    if result["error"] == "app_inactive":
        return JSONResponse(
            status_code=200,
            content={
                "status": "error",
                "type": "app_inactive",
                "message": result["message"],
                "action": "retry_later",
            },
        )
    
    if result["error"]:
        return JSONResponse(
            status_code=400,
            content={
                "status": "error",
                "type": result["error"],
                "message": result["message"],
            },
        )
    
    # Success - return token data
    return JSONResponse(
        status_code=200,
        content={
            "status": "success",
            "data": result["data"],
        },
    )
