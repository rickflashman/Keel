> Tracker: TICKET-# (name of project)
Verified: YYYY-MM-DD (last as-built review or release; the only date to trust)

## Stack
## Folder layout
## Commands
(Build, run, test, and lint commands added during development. Commands from the ticket stay in README.md.)
## Data model & APIs
(Include migrations, personal data, and retention, or say the project has none.)
## Auth & security
## Hosting & deployment
## Environment facts
(Facts the AI cannot learn from the code, 1 line each: staging and production URLs, folders or services never to touch, ports, accounts by name, and where things run. Names only, never secrets; values go in .env.example as names.)
## Operations
(Logging, error handling, backups and retention, monitoring, and what to do when it fails. Split to docs/RUNBOOK.md when this passes a page.)
### Known traps
(Lasting surprises and workarounds, moved here from HANDOFF.md. Write each trap as a rule that says what not to do: "- Do not (or Never, or Only) ...: (why). Source: (a decision note, a RESEARCH.md entry, or the date it was found). Reverses if: (optional; what makes the trap go away). Guard: (the check that catches it, or "none").")
## Testing
- What must be tested: (e.g., business logic, API endpoints, key user flows)
- Tools: (e.g., the project's test framework; a saved script only if there is no framework)
- Minimum bar: (e.g., new code ships with tests; targeted tests and the docs check pass for each change; a full regression passes before each release)
- Docs check: (`...`). The list of checks is in the script's header comment. Runs with every change; writes `test-results/docs.md`.
- Checked, not secrets (developer decision; docs check 9 skips these lines): (none)
- Optional hooks: (none, or each hook with its config file)
- Full regression command: (`...`)
- Stronger checks: (the developer's answer to the rule 9 question: "not used", "what-if cases", or "what-if cases and mutation testing" with the tool and command)
- Running tests: each test command writes `test-results/latest.md`, with the revision or the time; check the exit code and the counts. Test interactively only to debug, to explore a new check, or for visual checks.
### Area map
(One row per area. Use the feature groups from SPEC.md as the areas. Read this map before you search the code. Reading the files near your change is normal; use the map to find what is not near, such as the areas that use your code. In Depends on, name the shared libraries and other areas this area uses, most of all the ones that are not obvious from its folder. Update the map when code, tests, or areas change. Confidence: High = the developer reviewed the row; Inferred = from code, not yet reviewed; Low = incomplete read, and the row says where reading stopped. Verified: the date the developer last reviewed the row against the code; only that review sets it. Docs check 11 warns when the code of the area changed after it.)
| Area | Code (folders or files) | Entry points | Tests | Command (this area only) | ACs | Depends on | Confidence | Verified |
|---|---|---|---|---|---|---|---|---|
| (Login) | (src/auth/) | (src/auth/login.js) | (tests/login.test.js) | (`npm test -- login`) | (AC-1, AC-2) | (Data model, Auth) | (High) | (YYYY-MM-DD) |
| Docs | (scripts/check-docs.mjs) | | | (`node scripts/check-docs.mjs`) | | | High | |
## Links to diagrams
