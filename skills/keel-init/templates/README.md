# KEEL 3.0.0: starter templates

Generated from `KEEL.md` (https://github.com/rickflashman/keel). Do not edit by hand. Each template is a file in this folder at the path it takes in the project, with `.template` before its extension: copy `docs/SPEC.template.md` to `docs/SPEC.md`.

Copy these into each new project. Replace the placeholders (`Tracker`, `TICKET-#`, name, and web link if available), and follow or delete the guidance in parentheses. An example row or line in a template is also guidance: the `AC-1` example in `SPEC.md` and `RELEASE-CHECKLIST.md`, the milestones M0 to M2, and the example row of the work board. Replace each one with project content, or delete it. The `AGENTS.md` template is a maximum: at setup, delete the optional lines that do not apply (teams, area owners, and the Skills section when the project has no skill). The 2 code rules in Conventions are defaults: keep, change, or delete them. The Docs list holds only the docs whose reading rule no other section gives. Keep the entries for the files that exist in the project, plus `docs/RESEARCH.md`, which stays listed before it exists so the AI knows to create and use it. The other files from this standard need no entry. Keep the "Not used" and "Kept as is" lines, with "(none)" until the developer adds a file to one.

## `README.md`

Template: `templates/README.template.md`

## `docs/SPEC.md`

Template: `templates/docs/SPEC.template.md`

## `docs/ARCHITECTURE.md`

Template: `templates/docs/ARCHITECTURE.template.md`

## `docs/PLAN.md`

Template: `templates/docs/PLAN.template.md`

## `AGENTS.md`

Template: `templates/AGENTS.template.md`

## `CLAUDE.md`

Template: `templates/CLAUDE.template.md`

Keep the `@AGENTS.md` line first and on its own line.

## `.github/copilot-instructions.md`

Template: `templates/.github/copilot-instructions.template.md`

Keep the pointer lines first.

## `docs/decisions/0001-short-title.md` *(recommended; create when the first decision is recorded)*

Template: `templates/docs/decisions/0001-short-title.template.md`

A decision note is never edited, so the lines Affects, Source, Reverses if, and Invariant are for new notes only. A new note has them, also when the older notes of the project do not.

## `docs/RELEASE-CHECKLIST.md`

Template: `templates/docs/RELEASE-CHECKLIST.template.md`

Rule 6 gives the order of the release steps. Example prompt: *"Prepare release 1.0: run the release checklist and record the results."*

## `docs/HANDOFF.md` *(recommended; create when first needed)*

Template: `templates/docs/HANDOFF.template.md`

## `docs/plans/M<n>.md` *(optional; create at the first approved ready card of the milestone, when the milestone closes, or when the work board in `PLAN.md` passes about 15 open rows)*

Template: `templates/docs/plans/M-n.template.md`

## `docs/CHANGELOG.md` *(recommended; create at the first release)*

Template: `templates/docs/CHANGELOG.template.md`

Write it for testers, support staff, and other readers. Keep each entry short. The newest entry is at the top, so the AI reads only the newest entries.

## `docs/DESIGN.md` *(optional; required if the project has a UI)*

Template: `templates/docs/DESIGN.template.md`

`docs/DESIGN-GUIDE.html` has no template. It is a human-readable, visual version of `DESIGN.md`, so graphic designers have an easy reference. Regenerate it from `DESIGN.md` every time `DESIGN.md` changes, in the same task. Never edit it by hand. Make it one self-contained HTML file that opens in a browser with no other files or build step. Follow the `DESIGN.md` headings, and show the values visually, such as color swatches, type samples, and spacing examples. Start it with a comment saying it is generated from `DESIGN.md` and must not be edited by hand.

## `docs/USER-GUIDE.md` *(optional; for projects with end users)*

Template: `templates/docs/USER-GUIDE.template.md`

Write this file for end users, not for developers, in ASD-STE100 Simplified Technical English (STE): short sentences, active voice, one instruction per step, and approved words. Use the terms from the SPEC Glossary. Describe how the product works now, not planned features. Put screenshots in `docs/images/` and link them with relative paths.

## `docs/RUNBOOK.md` *(optional; create when the `ARCHITECTURE.md` Operations section passes a page)*

Template: `templates/docs/RUNBOOK.template.md`

Move the Operations content here and leave a link in `ARCHITECTURE.md`.

## `docs/MOCKUP.md` *(optional)*

Template: `templates/docs/MOCKUP.template.md`

Create this file only when the project will include mockups or prototypes.

## `docs/RESEARCH.md` *(optional)*

Template: `templates/docs/RESEARCH.template.md`

Record research worth keeping for a future session, and lasting findings from the as-built review or a drift report. Skip trivial lookups.

## `docs/archive/INDEX.md` *(optional; create during a migration or an absorb)*

Template: `templates/docs/archive/INDEX.template.md`

If the index already exists, add new rows to it.
