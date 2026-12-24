---
name: keel-interview
description: "KEEL 2.3.1 SPEC interview: asks the developer a few questions at a time about the gaps in docs/SPEC.md (edge cases, non-goals, trade-offs, constraints, glossary terms, acceptance criteria) and writes the answers as PROPOSED blocks for acceptance. Use in a KEEL project when the developer runs keel-interview (/keel:keel-interview or /keel-interview), asks to interview them about the spec, or wants to fill the gaps in SPEC.md."
argument-hint: "[feature or area to focus on]"
metadata:
  version: "2.3.1"
  source: "https://github.com/rickflashman/keel"
---
# KEEL 2.3.1: SPEC interview

Fill the gaps in `docs/SPEC.md` by interviewing the developer, under KEEL version 2.3.1 (December 24, 2026), https://github.com/rickflashman/keel.

If the developer gave instructions with the command, such as a feature to focus on, follow them: $ARGUMENTS

## Steps

1. **Confirm the project uses KEEL** (`AGENTS.md` has an `Aligned to KEEL` stamp and `docs/SPEC.md` exists). If not, stop and tell the developer to run `keel` first.
2. **Read `docs/SPEC.md`** and the area map in `docs/ARCHITECTURE.md`. List the gaps by section: Goals, Users, Glossary, Features & user stories, Constraints, Acceptance criteria & test cases, Non-goals, Open questions. The SPEC template is in `templates/docs/SPEC.md`.
3. **Interview.** Ask a few questions at a time, and skip questions the docs already answer. Cover edge cases, non-goals, trade-offs, constraints, glossary terms, and acceptance criteria. The developer may stop at any time.
4. **Write the answers as PROPOSED blocks** in `docs/SPEC.md`, next to the text they change, never only in chat (the rule and the block format are below). Give each new acceptance criterion the next `AC-n` ID and its test cases, and note that `docs/RELEASE-CHECKLIST.md` needs a matching row once the block is accepted.
5. **Keep `KEEL.md` in the project** (see *The project copy* at the end of this file).
6. **Report** the PROPOSED blocks by file and AC ID or heading, and list them in `docs/HANDOFF.md` under Waiting at the next session close.

Never edit accepted SPEC text. The standard is in `references/standard.md`.

## The interview rule

**SPEC interview:** Interview the developer about the gaps in `SPEC.md`: edge cases, non-goals, trade-offs, constraints, glossary terms, and acceptance criteria. Ask a few questions at a time, and skip questions the docs already answer. Write the resulting SPEC changes as PROPOSED blocks for acceptance (rule 1). The developer may decline.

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
