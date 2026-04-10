## Why

Operators switching accounts with `use-only` can still encounter stale Codex session continuity from previous sessions. This causes confusion because switching appears successful in account status, but requests may continue with old session affinity.

## What Changes

- Update `use-only` handling to always mint a fresh `codex_session` sticky key for the selected account.
- Remove existing durable `codex_session` mappings during the switch so continuity is reset.
- Return the new session key in the `use-only` API response.
- Keep existing behavior that invalidates stale sticky/session affinity for non-selected accounts and closes stale HTTP bridge sessions.

## Impact

- Code: `app/modules/accounts/*`, `app/modules/proxy/*`, `frontend/src/features/accounts/schemas.ts`
- Tests: `tests/integration/test_accounts_api_extended.py`, existing use-only bridge test coverage
- Specs: `openspec/specs/sticky-session-operations/spec.md`
