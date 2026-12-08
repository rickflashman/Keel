> Tracker: TICKET-# (name of project)
Verified: YYYY-MM-DD (last developer review against the code; the only date to trust)

## Goals
## Users
## Glossary
(One line per domain term: term, meaning. One term per concept. Use the same term in code names, the docs, and the user guide.)
### Retired names and IDs
(Keep this list at the end of the Glossary: each bullet below this heading is a retired name. One bullet for each name or ID that the project no longer uses, with the name in backticks: "- `old name` (YYYY-MM-DD): what it was. Replaced by: (the new name, or nothing)." Never use a retired name or ID again. Do not list a name that is also a common word: the check finds the exact name in each doc. When a criterion is removed, its ID goes here, and no new criterion gets that ID. Docs check 12 warns when a retired name or ID is in a current doc.)
## Features & user stories
(Group by area; the same areas appear in the area map in ARCHITECTURE.md. Name the files and interfaces involved, where known.)
## Constraints
(Non-functional requirements: performance, compatibility, security, accessibility, localization. Give each a testable acceptance criterion where possible.)
## Acceptance criteria & test cases
(Group by feature or milestone. Give each criterion an ID and its test cases. Each ID has a matching check in RELEASE-CHECKLIST.md. End each group with an end-to-end criterion that proves the feature works. A user story or a criterion can end with a note that says where it came from: "Source: (a ticket, a meeting and its date, a decision note, a question ID, or inferred from code)". The AI proposes changes as PROPOSED blocks next to the text they change; see AGENTS.md Making changes.)
### (Feature or milestone) - Area: (name)
- **AC-1:** (Testable: "Form shows an inline error for an invalid email.")
  - Given:
  - When:
  - Then:
## Non-goals
(What is out of scope.)
## Open questions / assumptions
(One bullet per open question or assumption, with an ID: "- **Q-1:** (The question.) Owner: (who answers). Blocks: (AC IDs or areas, or nothing)." The next ID is 1 above the highest Q-n in this file; never use an ID again. The AI adds a question as a PROPOSED block. An answer becomes a PROPOSED block that adds or changes a criterion, with "Source: Q-1", and that removes the bullet; the developer accepts it. A question that blocks a change stops its ready card.)
