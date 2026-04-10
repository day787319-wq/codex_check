## ADDED Requirements
### Requirement: Exclusive account activation provisions a fresh Codex session key
When an operator activates one account exclusively, the system SHALL create a fresh durable `codex_session` mapping for that selected account and return its key so clients can start a new Codex session immediately.

#### Scenario: Use-only returns new codex session key

- **WHEN** the dashboard calls `use-only` for an existing account
- **THEN** the system clears previous durable `codex_session` mappings
- **AND** creates a new durable `codex_session` mapping for the selected account
- **AND** returns the new key in the API response
