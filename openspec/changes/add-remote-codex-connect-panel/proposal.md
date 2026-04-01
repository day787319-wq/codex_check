## Why

Operators can already proxy Codex traffic through `codex-lb`, but the dashboard still assumes the client runs on the same machine and the README examples use `127.0.0.1`. For remote deployments, users have to manually translate those examples into a reachable server address before they can point the Codex app on their own computer at the proxy.

## What Changes

- Add a dashboard panel that shows a remote-friendly Codex connection setup for the current server.
- Reuse the existing runtime connect-address endpoint so the panel can show the detected IP or DNS name instead of hard-coding `localhost`.
- Provide copy actions for the remote Codex base URL and a ready-to-paste `~/.codex/config.toml` snippet.
- Explain the manual override path when the detected address is not usable, pointing operators at `CODEX_LB_CONNECT_ADDRESS`.
- Add frontend regression coverage for the new panel rendering and copyable configuration output.

## Impact

- Code: `frontend/src/features/dashboard/*`
- Tests: dashboard component tests
- Specs: `openspec/specs/frontend-architecture/spec.md`
