# KEEL 2.3.0: starter templates

Generated from `KEEL.md` (https://github.com/rickflashman/keel). Do not edit by hand. Each template is a file in this folder at the path it takes in the project, with `.template` before its extension: copy `docs/SPEC.template.md` to `docs/SPEC.md`.

Copy these into each new project. Replace the placeholders (`Tracker`, `TICKET-#`, name, and web link if available), and follow or delete the guidance in parentheses. An example row or line in a template is also guidance: the `AC-1` example in `SPEC.md` and `RELEASE-CHECKLIST.md`, the milestones M0 to M2, and the example row of the work board. Replace each one with project content, or delete it. The `AGENTS.md` template is a maximum: at setup, delete the optional lines that do not apply (teams, area owners, and the Skills section when the project has no skill). The 2 code rules in Conventions are defaults: keep, change, or delete them. The Docs list holds only the docs whose reading rule no other section gives. Keep the entries for the files that exist in the project, plus `docs/RESEARCH.md`, which stays listed before it exists so the AI knows to create and use it. The other files from this standard need no entry. Keep the "Not used" and "Kept as is" lines, with "(none)" until the developer adds a file to one.

## `docs/SPEC.md`

Template: `templates/docs/SPEC.template.md`

## `docs/RELEASE-CHECKLIST.md`

Template: `templates/docs/RELEASE-CHECKLIST.template.md`

The release gate. Create it at setup with one check per acceptance criterion in `SPEC.md`, and keep it in step as the criteria change. Before each release, have a fresh-context review against the acceptance criteria and the docs, write the drift report, run a full regression, including every check, and replace the Latest release section. Example prompt: *"Prepare release 1.0: run the release checklist and record the results."*

## `docs/HANDOFF.md` *(recommended; create when first needed)*

Template: `templates/docs/HANDOFF.template.md`

A short session handoff so the next session (same tool, a different tool, or a different developer) can pick up without guessing. It is not created at initialization. Create it at the first session close, or earlier if something important must be recorded right away. Every bullet is dated, and the file stays within its cap (rule 8). Example closing prompt: *"I'm closing this session. Run the close routine: route each item, write it to its doc, then rewrite docs/HANDOFF.md."* On a team, each developer keeps `docs/handoff/<developer>.md` from the same template, and `docs/HANDOFF.md` is not used.
