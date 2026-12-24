---
name: keel-as-built
description: "KEEL 2.3.1 as-built review of existing code: feature inventory, area map in ARCHITECTURE.md, SPEC acceptance criteria inferred from the code as PROPOSED blocks, and a differences and health report (built but not specified, specified but not built, no tests, secrets, risky dependencies). Changes no code. Use in a KEEL project when the developer runs keel-as-built (/keel:keel-as-built or /keel-as-built) or asks for an as-built review, to document existing code, or to set the Verified dates."
argument-hint: "[area names to review, or 'all']"
metadata:
  version: "2.3.1"
  source: "https://github.com/rickflashman/keel"
---
# KEEL 2.3.1: as-built review

Document what the code does now, under KEEL version 2.3.1 (December 24, 2026), https://github.com/rickflashman/keel. Change no code. Do not run tests unless the developer asks.

If the developer gave instructions with the command, such as the areas to review, follow them: $ARGUMENTS

## Before you start

- The project follows KEEL: `AGENTS.md` has an `Aligned to KEEL` stamp and `docs/ARCHITECTURE.md` and `docs/SPEC.md` exist. If not, stop and tell the developer to run `keel` first.
- The developer may choose only some areas. Confirm the scope before step 1.
- Use a subagent per area where the tool allows, so the main context stays small.
- The templates for the files you write are in `templates/`; the standard, including the rules on PROPOSED blocks and the area map, is in `references/standard.md`.
- When the review is complete, before the report, keep `KEEL.md` in the project (see *The project copy* at the end of this file).

## The review

**As-built review:** A review of existing code, offered after the path for a project with code (see After the path). The developer may decline or choose only some areas. On approval, follow these steps in order:
1. **Feature inventory.** List the features the code implements, each with its entry points (routes, commands, screens, jobs, public modules) and folders. Show the list. The developer confirms, renames, merges, or drops items. Do not read deeper until the list is confirmed.
2. **Area map.** Fill the area map in `ARCHITECTURE.md` for the confirmed areas: code, entry points, tests, command, dependencies (from imports). Set Confidence to Inferred on every row, and mark the table "Inferred from code, needs developer review".
3. **One area at a time, with a budget.** Read 1 area, write or update its `ARCHITECTURE.md` content (stack, folders, commands, data model, operations), then stop and report before the next. Use a subagent per area where the tool allows, so the main context stays small. If an area exceeds the budget, set its Confidence to Low and record where reading stopped.
4. **SPEC from behavior.** For each area, write feature text and acceptance criteria that describe what the code does now. If `SPEC.md` is empty or holds only the template, seed it and mark the content "Inferred from code, needs developer review". If `SPEC.md` has content, write the differences as PROPOSED blocks (see *Proposed changes to SPEC and DESIGN*). The same applies to `DESIGN.md`. Never change accepted SPEC or DESIGN text from code.
5. **Differences and health.** Report what is built but not specified, what is specified but not built, superseded approaches still in the code, areas with no tests, secrets found, and dependencies with known issues. Lasting findings go to `RESEARCH.md`; questions go to `HANDOFF.md` under Waiting. Set the Verified date in `ARCHITECTURE.md`, and in `SPEC.md` once the developer has reviewed it. Set the Verified date of an area map row when the developer has reviewed that row.
6. **Stop conditions.** Change no code. Do not run tests unless the developer asks.
7. **Offer the cross-compare review.** End the report with 1 line that says the cross-compare review is available (see `references/reviews.md`). Inferred docs are where most conflicts come from. Run the review only if the developer asks for it.

**Proposed changes to SPEC and DESIGN:** The AI never edits accepted text in `SPEC.md` or `DESIGN.md` (rule 1). It writes each proposal in the file, next to the text it changes, as a PROPOSED block, never only in chat:

```md
> PROPOSED 2026-10-31 (Claude Code): change AC-3 to allow an empty email.
> Reason: the form now has a guest path. Code: src/forms/signup.js.
```

A PROPOSED block is not a requirement and not a design. The developer accepts it by applying the edit and deleting the marker, rejects it by deleting the block, or tells the AI to do either. The developer may decide on several blocks at once, for example "accept all PROPOSED blocks in SPEC.md". The developer may also accept the blocks of a ready card together with the card, but only by saying so; approval of the card alone does not accept its blocks. A block is named by its file and the AC ID or heading it changes (`SPEC.md AC-3`). The AI lists pending blocks in its task summary and, at the next close, in `HANDOFF.md` under Waiting. No block may remain at a release (rule 6).

## The project copy

**The project copy:** `KEEL.md` stays in the root folder of each KEEL project, so a developer without the KEEL skill works with the same rules. Each KEEL skill has a full copy of `KEEL.md` in its own folder. In a project with a KEEL stamp (a new setup or a migration adds it), each skill does this step 1 time: after its other changes, and before the Initialization checklist and the report. This includes a run that finds that the project is up to date. A run of the skill is the developer's permission for this step only.

Use the first case below that applies. Copy the file with a copy command, with no change, and do not read the full file. To see a difference, use a compare command. Different line endings are not a difference. Name a new or replaced file in the report, and each kept file of cases 5 to 8. If the developer declined the plan of an upgrade or a migration, do not replace the file.

1. `KEEL.md` is on the "Not used" line of `AGENTS.md`: do nothing. The skill is then the reference.
2. `KEEL.md` is on the "Kept as is" line of `AGENTS.md`: the developer chose to keep the project's own file. Do nothing.
3. The root folder has no `KEEL.md`: add the copy, and do not ask. If the stamp is older than the skill, the file is newer than the docs until the next upgrade: tell the developer to run `keel-upgrade`. If the stamp is newer than the skill, do not add the copy: tell the developer to update the skill.
4. The 2 files are the same: do nothing.
5. The project file has a newer version than the skill: keep it, and tell the developer to update the skill.
6. The 2 files have the same version but different text: the project file has edits. Keep it, and tell the developer.
7. The project file has an older version, or no version line, and the task is not `keel`, `keel-init`, or `keel-upgrade`: keep it, and tell the developer to run `keel-upgrade`.
8. The project file has an older version, or no version line, in `keel`, `keel-init`, or `keel-upgrade`: compare it with the release of its own version, at `https://raw.githubusercontent.com/rickflashman/keel/v<version>/KEEL.md`. Save the release outside the project.
   - They are the same: replace the project file. Name this in the plan. If there is no plan, tell the developer in the report.
   - They differ, or you cannot get the release, or the file has no version line: show the differences that you found, and ask about this file separately. Approval of the plan is not an answer to this question. The choices are: replace the file; replace it and move the project's own rules to the Conventions of `AGENTS.md`; or keep it. To keep it, add `KEEL.md (edited)` to the "Kept as is" line, so that no skill asks again, and say in the report that the file is older than the docs.

---

This skill is generated from `KEEL.md` in https://github.com/rickflashman/keel. Do not edit it by hand; change `KEEL.md`.
