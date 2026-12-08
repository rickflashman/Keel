> Tracker: TICKET-# (name of project)
(Milestones and the work board. Every Shared or multi-file change gets a board row; a Small one-file change needs none. Track smaller tasks in the tracker.)

## Definition of ready
A Shared change, a change that touches several files, or a change whose approach is unclear starts only after the developer approves this card (classes: AGENTS.md Making changes):

    Change: (name, one line)
    Class: (Small / Shared / Release, and why)
    ACs: (added or changed; each written now as a PROPOSED block in SPEC.md or DESIGN.md, named by file and AC ID or heading)
    Files: (paths, with their areas from the area map in ARCHITECTURE.md; each planned rename, with the places that use the name)
    Tests: (to add or run, and the affected areas)
    Docs: (to update)
    Open questions: (each open Q-n in SPEC.md that blocks this change, or "none"; with a blocking question, the card is not ready)
    Out of scope: (what this change will not do)
    Least sure: (the 1 thing the developer must check with the most care, or "none")

    Do you approve this ready card? Reply "yes", or tell me what to change.

After the approval of a Shared change, save the card in docs/plans/M<n>.md, word for word, with the date. Never edit a saved card: a change after the approval needs a new card.

## Definition of done
Before calling a task done:
- Tests added/updated; targeted tests and the docs check pass, plus affected areas if other code uses the changed code (see the AGENTS.md Testing section; no full regression unless it calls for one)
- Shared change: fresh-context review of the diff against the ACs done, with the Review checklist below; findings fixed or listed; a change after the review, also a fix, has its own review of the new diff
- Area map in ARCHITECTURE.md updated if code, tests, or areas changed
- Task summary in this shape, every line present ("none" if empty), written for a reader who did not see the session (full paths, Glossary terms, no terms invented during the work):

      Changed: (files)
      Class: (Small / Shared / Release)
      Tested: (command -> pass/fail counts; results file; before and after screenshots for behavior that the user sees; a check you could not run is "Not run: reason", never passed)
      Reviewed: (fresh-context result for a Shared change and what the review covered, or n/a; a dismissed finding cites the file and line that shows it is wrong)
      Docs updated: (files) | Docs checked, no change: (files; search terms used)
      Proposed: (PROPOSED blocks by file and AC ID or heading)
      Decided without asking: (one line each)
      Skipped: (step and why)
      Least sure: (the 1 thing the developer must check with the most care, or "none")
      Next: (one action)

- Result matches the ready card, if there was one; anything outside it is reported, not done
- Code is readable and documented per the AGENTS.md Conventions
- Affected docs updated (SPEC and DESIGN changes written as PROPOSED blocks; all other docs updated directly)
- DESIGN-GUIDE.html, if it exists, regenerated if DESIGN.md changed
- USER-GUIDE.md, if it exists, updated if user-facing behavior changed
- RELEASE-CHECKLIST.md updated if acceptance criteria changed
- `.env.example` updated if environment variables changed
- AGENTS.md Docs and Skills lists updated if files or skills changed
- Work board row updated, if the change has one (Status; Done when finished)
- Milestone closed: its Done rows moved to docs/plans/M<n>.md, and 1 line for it kept below Milestones

## Review checklist
(For the fresh-context review of a Shared change. The reviewer gets the diff, the saved ready card, the ACs, and the test results. It does not get the author's explanation of why the change is right.)
- The diff does what the ready card says, and each AC of the card holds
- No change outside the ready card
- No rename of a name that is used outside the changed file (a file, a function, a shared variable, or a term), unless the ready card lists it; each renamed term is in the SPEC.md Retired names and IDs list or in a PROPOSED block for it, unless it is a common word
- Comments explain the code and the why, never the session, the prompt, or failed attempts
- The docs that the change affects are updated, and SPEC and DESIGN changes are PROPOSED blocks
- The report says what the review covered: this diff only. A change made after the review, also a fix, needs a review of the new diff

## Milestones
(When a milestone closes, keep 1 line for it here, with the file that has its record.)
- [x] M0: (name; closed YYYY-MM-DD; record: docs/plans/M0.md)
- [ ] M1: (name; owner; status)
- [ ] M2:

## Work board
(One row per work item in the current milestone. Claim an item by setting Owner and Status before you start. Two In progress rows may not list the same file; if another row holds a file you need, do not start: add the dependency and pick another item or ask. Mark Done; delete nothing. When a milestone closes, move its Done rows to docs/plans/M<n>.md. When open rows pass about 15, move this table to docs/plans/M<n>.md and keep only the milestones here. Keep this file at 150 lines or fewer (docs check 12). A solo developer keeps the board too; it stays short.)
| Item | Owner | Areas | Files | Status | Branch or ticket | Started |
|---|---|---|---|---|---|---|
| (Guest signup) | (Rick / Claude Code) | (Signup) | (src/forms/signup.js) | (Ready / In progress / Blocked / Review / Done) | (TICKET-12) | (YYYY-MM-DD) |
