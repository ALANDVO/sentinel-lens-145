# Changelog

## 1.3.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.2.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.1.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.0.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

# sentinel-lens-145 Changelog

## [0.1.0] - 2026-12-12

### Added
- **Meta Ads OAuth 'App inactive' fix**: Backend MCP OAuth handler now detects Facebook's 'app_inactive' error and returns a user-friendly message instead of failing silently. Frontend component displays: "This app is not currently accessible. The developer is aware of the issue. Try again later or use a different method."
- **OAuth endpoints**: `GET /mcp/oauth/meta-ads/authorize` and `POST /mcp/oauth/meta-ads/callback` for Meta Ads connection flow
- **Status endpoints**: `GET /mcp/status/health` and `GET /` for service health
- **React frontend**: `MetaAdsConnection` component with connect/retry/disconnected states, and `MetaAdsPage` integrated into the app layout
- **Contact/footer**: Alan Vo website (https://alanvo.net) and X profile (@alanvoasi) added to footer

### Changed
- Updated `feature-plan.json` to track `meta_ads_oauth_fix` as completed
- Updated `PLAN.md` with detailed implementation notes and roadmap

### Fixed
- Meta Ads OAuth flow now gracefully handles Facebook's 'Aplicativo inativo' response
- No more silent failures when Facebook OAuth returns app inactive status

- **Meta Ads OAuth connect flow**: Frontend `connect` function now properly retrieves the OAuth authorization URL and redirects the user's browser to Facebook instead of sending an empty code and failing silently.

## [0.1.1] - 2027-01-02

### Fixed
- **Meta Ads OAuth code capture**: Fixed `MetaAdsConnection.tsx` useEffect to properly capture the authorization code from Facebook OAuth redirect. Changed the effect dependency from `[isConnecting]` to `[location.search, isConnecting]` and added `useLocation` from `react-router-dom` to detect URL changes when Facebook redirects back with the authorization code. This ensures the code exchange for token occurs after the user completes Facebook OAuth sign-in.

---

Alan Vo · [X: @alanvoasi](https://x.com/alanvoasi)
