# Product development plan

Each round completes one feature or repair. Future items are planned, not implemented claims.

## Current round

continue-implementation

## Roadmap

### continue-implementation — Continue implementation and resolve known failures

Status: in_progress

Acceptance:
- Run checks, fix failures, and implement the next planned feature

Implementation: `Meta Ads OAuth flow: added callback code capture from Facebook redirect in MetaAdsConnection.tsx useEffect; connect() now triggers full flow with code exchange; retry clears code from URL; app_inactive banner supported on callback`

Tests: `backend/test_oauth.py continues to pass (3/3)`, `Frontend: manual verification of OAuth flow with code capture`

---

Alan Vo · [alanvo.net](https://alanvo.net) · [X: @alanvoasi](https://x.com/alanvoasi)
