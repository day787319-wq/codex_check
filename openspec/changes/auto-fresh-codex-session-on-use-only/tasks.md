## 1. Exclusive switch session reset

- [x] 1.1 Ensure `use-only` clears durable `codex_session` mappings and creates a fresh session key mapped to the selected account
- [x] 1.2 Return the generated session key from the `use-only` API response payload
- [x] 1.3 Keep affinity invalidation behavior for non-selected accounts and close stale HTTP bridge sessions

## 2. Verification

- [x] 2.1 Update integration tests for use-only response payload and sticky-session reset expectations
- [x] 2.2 Run focused backend integration tests for use-only account switching and bridge invalidation
- [ ] 2.3 Run `openspec validate --specs`
