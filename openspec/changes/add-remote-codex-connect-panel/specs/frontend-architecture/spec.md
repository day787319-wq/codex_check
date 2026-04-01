## ADDED Requirements
### Requirement: Dashboard shows remote Codex connection setup
The Dashboard page SHALL show a helper panel that lets an operator connect a Codex client running on another computer to the current `codex-lb` server.

#### Scenario: Dashboard shows detected remote Codex base URL

- **WHEN** the dashboard can resolve a runtime connect address for the current server
- **THEN** it shows a copyable Codex base URL using that address and the current dashboard port
- **AND** the URL targets `/backend-api/codex`

#### Scenario: Dashboard shows copyable Codex config snippet

- **WHEN** the remote Codex connection helper is rendered
- **THEN** it shows a copyable `~/.codex/config.toml` snippet
- **AND** the snippet configures a provider that points to the displayed remote Codex base URL
- **AND** the snippet keeps the documented `wire_api = "responses"` and websocket support settings

#### Scenario: Dashboard explains unresolved connect address

- **WHEN** the runtime connect address is unavailable or falls back to a placeholder
- **THEN** the helper still renders a copyable setup snippet
- **AND** it explains that the operator can set `CODEX_LB_CONNECT_ADDRESS` if the detected address is not reachable from their computer
