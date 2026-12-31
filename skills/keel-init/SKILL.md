---
name: keel-init
description: "KEEL 3.0.0 new setup: creates the baseline docs for a project that has no documentation yet (README, docs/SPEC, ARCHITECTURE, PLAN, RELEASE-CHECKLIST, AGENTS.md, CLAUDE.md, copilot-instructions) from the KEEL templates, then runs the initialization checklist. Use when the developer runs keel-init (/keel:keel-init or /keel-init) or asks to initialize a new project with KEEL. For a project that already has docs, use keel-upgrade."
disable-model-invocation: true
argument-hint: "[ticket ID or project description]"
metadata:
  version: "3.0.0"
  source: "https://github.com/rickflashman/keel"
---
# KEEL 3.0.0: new setup

Create the baseline documentation for a project that has no documentation yet. Version 3.0.0 (December 31, 2026), https://github.com/rickflashman/keel.

If the developer gave the ticket ID, the project description, or other instructions with the command, use them: $ARGUMENTS

## Steps

1. **Check first.** Follow the Check first rule below. If the path is not *New setup*, stop and tell the developer to run `keel-upgrade` (migration or upgrade) or `keel` (any path). Do not continue with a project that already has docs.
2. **Ask before you create any file.** Ask these 3 questions together, and wait for the answers. If the AI tool has an interactive question tool, use it: 1 question for each item, with free text for items 1 and 2, and the choices Yes and No for item 3. If it has no such tool, send this message as plain chat text. Skip only a question the developer already answered with the command. Never take the project name from the folder name. If the developer does not answer an item, leave its placeholder (see *Linking to the project tracker*).

       Before I create the files, 3 questions:
       1. Tracker and ticket ID, with the ticket link if you have one (or "none"):
       2. Project name and a short description:
       3. Does the project have a user interface (yes or no)?

3. **Create the required files** in numbered order from `templates/` (guidance for each file: `templates/README.md`). Create optional files only where the table says they are needed now, such as `docs/DESIGN.md` for a project with a UI. Follow the folder layout exactly.
4. **Add the docs check script** and its row to the area map (see *Docs check and drift report*). The reference scripts are `checks/check-docs.py` and `checks/check-docs.mjs` in this skill's folder. When you fill the Testing section of `docs/ARCHITECTURE.md`, ask the stronger checks question at the end of this file. Show all 3 options and wait for the developer's choice; never choose for the developer.
5. **Keep `KEEL.md` in the project:** add or update the file in the root folder of the project, as *The project copy* at the end of this file says. Never overwrite a file with edits.
6. **Run the Initialization checklist** below and report any item that fails.
7. **Ask about the offers** as direct questions, and wait for each answer (see After the path): the as-built review (`keel-as-built`) if the project has code, then always the SPEC interview (`keel-interview`).

Never overwrite a file that already exists; merge or ask. The rest of this file is the part of the standard that a new setup needs. The working rules (rule 1 to rule 11), the risk classes, and project skills are in `references/rules.md`. Read it only when a step or a template names a rule and you need its full text.

## Initialization rules

- **Check first:** Before you create anything, check the project and choose 1 path:
  - **Upgrade:** `AGENTS.md` (or `CLAUDE.md` before 1.2.0) has a version stamp older than this skill's version. A stamp that names *AI-PROJECT-DOCS-STANDARD* is an older version of this standard (KEEL 1.x). Follow the upgrade-only path in `references/migration.md`.
  - **Migration:** the project has any file that the Inventory step would find, even a single `README.md` or rules file. A project with a stamp is never a Migration: it is an Upgrade, or it is up to date. A file outside the standard in such a project, such as a package README, is a candidate to absorb (see *The documentation files*). Follow `references/migration.md`.
  - **New setup:** the project has none of these. Create the files from the templates in `templates/` (guidance: `templates/README.md`).

  If the stamp is newer than this standard, change nothing: tell the developer the 2 versions, and ask for the newer `KEEL.md` or KEEL skill.

  If the root folder also holds `AI-PROJECT-DOCS-STANDARD.md`, it is an older version of this standard: follow this skill, and tell the developer. When the upgrade is complete, ask the developer once whether to delete the old file; do not delete, move, or archive it without that answer. Tell the developer which path you chose and why before you continue. If the stamp is this skill's version and there is nothing to bring in, say that the project is up to date, and stop. A KEEL skill first does *The project copy* step (see *The project copy* in `SKILL.md`).
- **Missing information:** Before you create any file, ask the developer these 3 questions together, and wait for the answers. If the AI tool has an interactive question tool, use it: 1 question for each item, with free text for items 1 and 2, and the choices Yes and No for item 3. If it has no such tool, send this message as plain chat text. Skip only a question the developer already answered. Never take the project name from the folder name. If the developer does not answer an item, leave its placeholder.

      Before I create the files, 3 questions:
      1. Tracker and ticket ID, with the ticket link if you have one (or "none"):
      2. Project name and a short description:
      3. Does the project have a user interface (yes or no)?
- **Existing files:** Never overwrite a file or folder from this standard that already exists. Merge the new content in, or propose the change, and ask the developer first.
- **After the path:** When the path is complete, run the Initialization checklist and report. If the project has no optional hook, the report says in 1 line that the developer can ask for one (see *Docs check and drift report*). Then make these offers. Ask each offer as a direct question, with the interactive question tool if the AI tool has one, and wait for the answer. A line in the report is not an offer.
  1. **As-built review:** if the project has code. After an Upgrade, offer it only when `ARCHITECTURE.md` has no Verified date.
  2. **SPEC interview:** after every New setup and every Migration, and after any path that seeds or migrates `SPEC.md`. When you also offer the as-built review, ask about the interview after the developer answers the first offer.
- **As-built review:** A review of existing code, offered after the path for a project with code (see After the path). The developer may decline or choose only some areas. On approval, run the `keel-as-built` skill, which holds the steps. If that skill is not installed, follow the As-built review steps in the Initialization rules of `KEEL.md` (https://github.com/rickflashman/keel).
- **SPEC interview:** Interview the developer about the gaps in `SPEC.md`: edge cases, non-goals, trade-offs, constraints, glossary terms, and acceptance criteria. Ask a few questions at a time, and skip questions the docs already answer. Write the resulting SPEC changes as PROPOSED blocks for acceptance (rule 1). The developer may decline.

## Folder layout

```
project/
├── KEEL.md                 (the standard; it stays here, also when this skill is installed)
├── README.md
├── AGENTS.md
├── CLAUDE.md
├── .github/
│   └── copilot-instructions.md
├── .claude/                (optional)
│   └── skills/
│       └── <skill-name>/
│           └── SKILL.md
├── .env.example            (optional)
├── test-results/           (written by test runs: latest.md, docs.md, status.md, handoff-previous.md; excluded from version control)
└── docs/
    ├── SPEC.md
    ├── ARCHITECTURE.md
    ├── PLAN.md
    ├── RELEASE-CHECKLIST.md
    ├── decisions/             (recommended)
    ├── HANDOFF.md             (recommended; created when first needed)
    ├── handoff/               (teams only; one <developer>.md per developer, in place of HANDOFF.md)
    ├── plans/                 (one M<n>.md per milestone: its approved ready cards and its work board rows)
    ├── CHANGELOG.md           (recommended; created at the first release)
    ├── DESIGN.md              (optional; required if the project has a UI)
    ├── DESIGN-GUIDE.html      (optional; required if the project has a UI)
    ├── USER-GUIDE.md          (optional; for projects with end users)
    ├── RUNBOOK.md             (optional; split from the ARCHITECTURE.md Operations section)
    ├── images/                (optional; screenshots and images for the docs; evidence/ for the screenshots of a release)
    ├── MOCKUP.md              (optional)
    ├── RESEARCH.md            (optional)
    └── archive/               (optional; created by a migration or an absorb)
        └── INDEX.md           (lists each archived file and its status)
```

The docs check script (see *Docs check and drift report*) lives where the project keeps its tests, or in `scripts/` if the project has no test folder.

## The documentation files

| # | File | Status | Purpose | Seeded from the ticket |
|---|---|---|---|---|
| 1 | `README.md` | Required | For humans: what the project is, how to run it, owners and support, links | Full description + link |
| 2 | `docs/SPEC.md` | Required | What and why: goals, users, glossary, features, user stories, constraints, acceptance criteria, non-goals | Requirements |
| 3 | `docs/ARCHITECTURE.md` | Required | How: stack, folders, commands, data model, APIs, auth, hosting, deployment, operations, testing, the area map, diagrams | Approach, deployment notes |
| 4 | `docs/PLAN.md` | Required | Execution: milestones, the work board, Definition of ready, Definition of done | Rarely |
| 5 | `AGENTS.md` | Required | AI working rules, precedence, and lists of the docs and skills, shared by all AI coding tools | n/a |
| 6 | `CLAUDE.md` | Required | Loads `AGENTS.md` into Claude Code with an import line, plus optional Claude-only notes | n/a |
| 7 | `.github/copilot-instructions.md` | Required | Points GitHub Copilot to `AGENTS.md` and its listed skills, plus optional Copilot-only notes | n/a |
| 8 | `docs/RELEASE-CHECKLIST.md` | Required | Release gate: one check per SPEC acceptance criterion, the non-test release steps, and the latest release result | n/a |
| - | `docs/decisions/` | Recommended | One short note per major decision, numbered in order. Create the folder with the first decision. | n/a |
| - | `docs/HANDOFF.md` | Recommended | Short handoff to the next session: next action, open items, traps. Dated bullets, within the rule 8 cap. Create it at the first session close, or earlier to record something important. | n/a |
| - | `docs/handoff/<developer>.md` | Teams only | One handoff per developer, same template and rules as `HANDOFF.md`. Used in place of `HANDOFF.md` when more than 1 developer works on the project. | n/a |
| - | `docs/CHANGELOG.md` | Recommended | Release history, newest first: what was added, changed, and fixed in each release. Create it at the first release. | n/a |
| - | `docs/plans/M<n>.md` | Optional (required when a Shared change has an approved ready card) | The record of 1 milestone: its approved ready cards and its work board rows. Create it at the first approved ready card of the milestone, when the milestone closes, or when the work board in `PLAN.md` passes about 15 open rows. A project with no milestones uses `M1.md`. | n/a |
| - | `docs/DESIGN.md` | Optional (required if the project has a UI) | UI/UX: colors, type, spacing, components, layout, accessibility, wireframe links | UI/UX or design notes |
| - | `docs/DESIGN-GUIDE.html` | Optional (required if the project has a UI) | Visual version of `DESIGN.md` for graphic designers, regenerated from it; never edited by hand | n/a |
| - | `docs/USER-GUIDE.md` | Optional (for projects with end users) | Task-based guide for the people who use the product but do not develop or maintain it | n/a |
| - | `docs/RUNBOOK.md` | Optional | Operations guide for support staff: services, logs, common failures and fixes, backups, contacts. Split from the `ARCHITECTURE.md` Operations section when it passes a page. | n/a |
| - | `docs/images/` | Optional | Screenshots and images used by the docs, such as the user guide | n/a |
| - | `docs/MOCKUP.md` | Optional | Mockup-only instructions, temporary sample data, and project-specific mockup decisions | n/a |
| - | `docs/RESEARCH.md` | Optional | Results of research and comparisons, including options not chosen, kept for later sessions | n/a |
| - | `docs/archive/` | Optional | Original documentation files moved by a migration or an absorb, kept for history only, with `INDEX.md` giving each file's status. Never delete them, and never use them as a source of current information. | n/a |
| - | `.claude/skills/<skill-name>/SKILL.md` | Optional | Project-specific skills, one folder per skill | n/a |
| - | `.env.example` | Optional | Names of the required environment variables, with no real values. Required if the project uses environment variables. | n/a |

**Sections that do not apply:** Create every required file and keep all its headings. If a section does not apply, say why in the file. Example: the `ARCHITECTURE.md` Auth & security section says the project has no authentication.

**Files a developer removes:** A developer may decide not to use a file from this standard, even a required one. That decision overrides this standard. List each such file on the "Not used" line of the `AGENTS.md` Docs list. Never recreate a file on that line, and never report it as missing. If a file from this standard is missing and is not on that line, ask the developer once whether to recreate it, and record the answer there. `KEEL.md` is the exception: a KEEL skill adds it without a question (see *The project copy* in `SKILL.md`).

**Doc files outside the standard:** A migration brings existing docs into the standard at setup. After setup, new doc files can still appear: a notes file, a Word or PDF file, a wiki export, or a second README. When the AI finds such a file, inside or outside `docs/`, it offers to absorb it. Do not link to the file as a source instead. To absorb a file, follow migration steps 3 to 7 for that file only (see `references/migration.md`): resolve currency, map the current content to its target docs, get approval, move the content, and archive the original in `docs/archive/` with a row in `INDEX.md`. Then update every link to the file. If the developer declines, list the file on the "Kept as is" line of the `AGENTS.md` Docs list, and do not offer again. The docs check flags these files (check 5).

**Projects with no UI:** Do not create `DESIGN.md` or `DESIGN-GUIDE.html`, and leave them out of the `AGENTS.md` Docs list. Keep the Precedence line and the Making changes line of `AGENTS.md` as they are: they name files that the project can add later. If the project later gains a UI, create both from the templates.

**Projects with end users:** Create `USER-GUIDE.md` once end users have a working feature to use. Write it in ASD-STE100 Simplified Technical English (STE), and describe current behavior (see `templates/README.md`).

**Projects with more than 1 developer:** Count developers, not tools: a solo developer who uses 2 AI tools is still 1 developer. The work board in `PLAN.md` holds the shared state: who holds which item, which files it touches, and its status. Each developer has a handoff file `docs/handoff/<developer>.md` (the developer's name in lowercase with no spaces, such as `rick.md`), rewritten only by that developer's sessions, and `docs/HANDOFF.md` is not used. The Handoff file line in `AGENTS.md` names the form the project uses. A board Owner is a developer name, with the tool after it when useful ("Rick / Claude Code").

Create other optional files only when needed, from their templates. If the `AGENTS.md` template has a Docs entry for the file, add that entry.

**Research versus decisions:** Use `docs/RESEARCH.md` for research results or data that do not belong in the plan, specs, architecture, or decisions.

- **Decision note:** records *what* we chose and *why*, in a sentence or two. Example: "We chose A over B because it was faster." The AI must not reverse it.
- **Research entry:** records the *evidence* behind a choice, such as the actual test results for A and B. If A later fails, the entry shows whether B is a viable fallback. Research entries may be updated.

When a decision rests on research, the decision note links to the research entry.

**Acceptance criteria versus the release checklist:** `SPEC.md` defines correct behavior. Each acceptance criterion has an ID (`AC-1`, `AC-2`, and so on) and its test cases, grouped by feature or milestone, so development can test one part at a time. `RELEASE-CHECKLIST.md` proves a release meets all of them: one check per ID, plus non-test release steps such as updating the version and the docs (rule 6).

**Proposed changes to SPEC and DESIGN:** The AI never edits accepted text in `SPEC.md` or `DESIGN.md` (rule 1). It writes each proposal in the file, next to the text it changes, as a PROPOSED block, never only in chat:

```md
> PROPOSED 2026-10-31 (Claude Code): change AC-3 to allow an empty email.
> Reason: the form now has a guest path. Code: src/forms/signup.js.
```

A PROPOSED block is not a requirement and not a design. The developer accepts it by applying the edit and deleting the marker, rejects it by deleting the block, or tells the AI to do either. The developer may decide on several blocks at once, for example "accept all PROPOSED blocks in SPEC.md". The developer may also accept the blocks of a ready card together with the card, but only by saying so; approval of the card alone does not accept its blocks. A block is named by its file and the AC ID or heading it changes (`SPEC.md AC-3`). The AI lists pending blocks in its task summary and, at the next close, in `HANDOFF.md` under Waiting. No block may remain at a release (rule 6).

**Routing table:** The home of each kind of content. `docs/HANDOFF.md` is a temporary handoff between sessions, tools, or developers, not a general record of what the AI remembers. The close routine (rule 5) routes each item to its home with this table, and only leftovers stay in `HANDOFF.md`. The top of the `HANDOFF.md` template repeats the steps and the routes on purpose, so the AI sees them each time it edits the file, and `AGENTS.md` stays short.

| Content | Goes in |
|---|---|
| A choice and why it was made | `docs/decisions/` |
| Test results, options compared, fallbacks | `docs/RESEARCH.md` |
| Milestones and milestone-level next work | `docs/PLAN.md` |
| Unfinished work that needs its own task | A work board row in `docs/PLAN.md` |
| Commands, structure, stack, environment facts, lasting traps | `docs/ARCHITECTURE.md` |
| Release check results | `docs/RELEASE-CHECKLIST.md` |
| Requirement or UI changes | PROPOSED block in `SPEC.md` or `DESIGN.md`; listed in `HANDOFF.md` under Waiting until accepted |
| A question about a requirement that has no answer yet | `SPEC.md` Open questions, with the next `Q-n` ID, as a PROPOSED block |

**AI instruction files:** `AGENTS.md` is a shared format that many AI coding tools read, including Claude Code and GitHub Copilot. It holds all the AI working rules, so a project keeps working as tools change. The other two files only point to it, plus optional notes for their own tool. Do not copy rules from `AGENTS.md` into either one.

- `CLAUDE.md` starts with the line `@AGENTS.md`, which imports `AGENTS.md` into Claude Code. The import works in every current Claude Code setup, also in sessions that cannot read `AGENTS.md` directly, and never loads the rules twice. Do not replace it with a symbolic link (links need extra permissions on Windows).
- `.github/copilot-instructions.md` points GitHub Copilot to `AGENTS.md` for setups that do not read `AGENTS.md` directly. Only GitHub Copilot reads it, not *Microsoft Copilot* or *Microsoft 365 Copilot*. Use the exact file name, with the leading dot in `.github`. It needs no GitHub repository or version control. Create it even if you only use Claude Code, so others can use GitHub Copilot with the same rules.

**Personal rules files:** A developer may also have a personal rules file that the tool loads in every project, such as `~/.claude/CLAUDE.md`. This document does not manage it: the AI never copies it into the project docs, and a migration or an absorb does not read it. Keep personal preferences there: how the AI writes to you, and which tools you prefer. Keep everything the project needs in `AGENTS.md`, so the next developer and the next tool get the same rules. A personal rule is not a direct developer instruction. If it conflicts with a project doc on something that changes the project (code, tests, or docs), the project doc wins, because other developers and tools do not see the personal file. Tell the developer once. An instruction that the developer gives in the session still overrides.

## Linking to the project tracker

Most projects have a ticket, work item, or issue in a tracker such as Jira, Azure DevOps, GitHub Issues, or Linear. Any tracker works, with any section names. Where the table lists a "Seeded from the ticket" section, copy ("seed") the file's first draft from the matching part of the ticket's description (for example, a Requirements or Approach section).

- `README.md` and every Markdown file in `docs/`, except decision notes and files in `docs/archive/`, start with the header line `> Tracker: TICKET-# (name of project)`, with the tracker's name in place of `Tracker` and the ticket ID in place of `TICKET-#`, for example `> Jira: BOOK-12 (Booking Portal)` or `> GitHub: #42 (Booking Portal)`. The README also links to the ticket and starts with the full ticket description.
- The ticket seeds the first drafts only. After setup, the docs are the source of truth, and the AI never copies the ticket over them. When the ticket changes later, the AI writes the change into the docs like any other change (rule 2), and the new description in the README.
- Include the ticket ID in the names of work items and in any notes or messages about the work. Decision notes carry no ticket ID.
- If no ticket ID has been assigned yet, leave the `TICKET-#` placeholder. The developer fills it in later, or gives it to the AI to replace every placeholder.
- If the project has no tracker, replace each header with `> Project:` and the name of the project, with no parentheses, for example `> Project: Booking Portal`. Omit the ticket link and ticket IDs, and ask the developer for a project description to use instead. In the `AGENTS.md` template, delete the line "Always: mention the ticket ID when describing work". Keep the other template text.
- A presentation README is the exception. A `README.md` whose first line with text starts with an HTML tag or with an image, such as a centered logo in a public repository, keeps that form and needs no header line. The other docs keep their header lines.

## Docs check and drift report

**Docs check** is a saved script that needs no dependency. KEEL requires no runtime: the AI never installs one for the docs check, and never asks the developer to install one. It is listed in the area map as area *Docs* and runs with the targeted tests of every change; a red check is a failing test. It writes its results to `test-results/docs.md` and the status report to `test-results/status.md`, so the area test results in `test-results/latest.md` survive the same task.

KEEL has 2 reference scripts, `check-docs.py` (Python 3.8 or newer) and `check-docs.mjs` (Node.js 18 or newer). They are in the `checks/` folder of each KEEL skill that writes the script. In the KEEL repository (https://github.com/rickflashman/keel), that is `skills/keel/checks/`. The 2 scripts give the same result. At setup or upgrade, the AI gets the script in this order:

1. **Copy a reference script.** If the project uses Python or Node.js, copy that script and do not change its checks. If the project has no language yet, or uses another language, and Python 3.8 or newer or Node.js 18 or newer is installed on the developer's machine, copy the script for the installed runtime. If both are installed, copy the Python script. Then record the runtime in `ARCHITECTURE.md`, and tell the developer in 1 line of the report. The script finds the project root by itself: the nearest folder that has `AGENTS.md`, from its own folder upward.
2. **Port a reference script.** If step 1 does not apply, read the 2 reference scripts as text: they show each check exactly, and you do not run them. Write the script in a language that is installed on the developer's machine, the language of the project first, as a port of a reference script: the same checks, the same results file, and the options `--root` and `--today`. If no such language fits, write a shell script (`sh` on macOS and Linux, PowerShell on Windows), and port it when the stack is chosen. Record the language in `ARCHITECTURE.md`. Test the port: for each check, make 1 wrong input in a copy of the project, and see the check fail.

If you cannot get a reference script, for example with `KEEL.md` alone and no network, write the script from the definitions below. Choose the language as step 2 says, and record it in `ARCHITECTURE.md`. Say in the report that the script is not a copy or a port.

It is the one script this standard asks for. The script keeps the list of checks, with a short form of these definitions, in its header comment, so the list survives without this skill. The first line of that comment names the version that the list comes from, in the form `Docs check for KEEL X.Y.Z`, with this skill's version. A check that the project adds goes after the 12 checks, in the comment and in the results.

**Optional hooks:** A hook runs a command at a fixed event. No rule of this standard depends on a hook. KEEL defines 2: a Git pre-commit hook that runs the docs check and stops the commit when a check fails (`git commit --no-verify` skips it), and a session start hook that gives the handoff file to the AI. Add a hook only when the developer asks, and write it on the Optional hooks line of `ARCHITECTURE.md` Testing. The setup text for each AI tool is in `references/hooks.md`.

These rules apply to every check:

- **Result:** A check passes, passes with warnings, or fails. The script ends with exit code 0 when no check fails, and with exit code 1 when a check fails. `test-results/docs.md` starts with 5 lines: the first line of the header comment, the date (`Date: YYYY-MM-DD`), the revision (`Revision:`, then the commit or the SVN revision, and if files have uncommitted changes, without `test-results/`; with no history, the time of the run), the result (`Result: PASS` or `Result: FAIL`), and the counts (`Checks: 12 run, 11 passed, 1 failed; 2 warnings, 1 failures`). Then it has 1 line for each check, in the form `- Check 3 (title): pass`, with `pass`, `pass with warnings`, or `fail`. Then it has 1 line for each warning and each failure, with the check, the file, and the line number, in the form `- failure (check 3): docs/SPEC.md:12: text`. A finding about a whole file gives line 1.
- **The docs:** `README.md` and every Markdown file in `docs/`. Checks 4, 6, and 7 do not read `docs/archive/`, because archived files are not edited (the only exception is a secret, rule 7).
- **Lines in `AGENTS.md`:** On the Not used line and the Kept as is line, the items come after the colon, with commas between them. A note in parentheses after an item is not part of its name, and "(none)" means no items.
- **Version control:** The project has Git when its root folder has `.git` and the `git` command answers. Else it has SVN when its root folder has `.svn` and the `svn` command answers. With SVN, the check reads only the local copy and never contacts the server, so a date or a revision is as of the last `svn update`. Without a history, a check uses the fallback that it names, or that part does not run and the status report says "Not run" and the reason.
- **PROPOSED block:** a group of lines that start with `>`, in `SPEC.md` or `DESIGN.md`. Its first line starts with `> PROPOSED`, then a date in the form `YYYY-MM-DD`. A block with no date is still a block (check 8).
- **A missing file:** If `AGENTS.md` does not exist, check 1 fails. If `SPEC.md` or `RELEASE-CHECKLIST.md` does not exist, check 3 fails. In every other check, a file that does not exist gives no finding, and without `AGENTS.md` its lines have no items.

It checks:

1. `AGENTS.md` is within its caps (rule 8: a warning above 120 lines or 1,200 words, a failure above 140 lines or 1,500 words) and has the version stamp, `Aligned to KEEL X.Y.Z`. If it has no stamp, check 1 fails and the other checks run. The version in the stamp is the same as the version in the first line of the script's header comment. If they differ, the script reports only this failure, "The docs check is from KEEL X.Y.Z; update it to the version in AGENTS.md", because an older check list can give wrong findings.
2. `docs/HANDOFF.md` and each `docs/handoff/*.md` is within its cap (rule 8: a warning above 40 lines, a failure above 50), and every bullet starts with a date; a bullet with no date is a failure. A bullet is a line that starts with `- ` below a `##` heading, and its date has the form `(YYYY-MM-DD)`. No bullet is carried forward: compare each bullet, without its date, with the earlier versions of the same file. A bullet that was also in the previous version is carried once (a warning). A bullet that was also in the 2 previous versions is carried twice (a failure). A bullet below the Waiting heading that has the word PROPOSED is not counted (check 8 covers it). A change is a new version only when the bullets and the Last updated line both differ from the last version: an edit that keeps that line is in the same session. In a file without that line, an edit that only adds bullets is not a new version. With Git, read the earlier versions from the last 30 commits of the file. With SVN (its history is on the server), without version control, or when the last commit does not have the file (for example, version control excludes the handoff file), the check keeps its own snapshot in `test-results/handoff-previous.md` (on a team, `test-results/handoff-previous-<developer>.md` for each handoff file): the bullets of the last version it saw, each with its carry count. The check updates the snapshot only when the bullets changed, and the script chooses its format. The AI never edits the snapshot.
3. Every `AC-n` in `SPEC.md` outside PROPOSED blocks has a row in the Requirement checks table of `RELEASE-CHECKLIST.md`, and every row has such an AC. A row is a table row whose first cell is an `AC-n` ID. An ID in the Retired names and IDs list of `SPEC.md` (check 12), or below its Open questions heading, is a reference and not an AC, in this check and in check 10. An ID in a PROPOSED block below that heading is an AC of that block.
4. Every link target, every path in the area map, and every command exists. A link target is the target of a Markdown link or image; a URL and an anchor (`#...`) are not checked. A link in a code span or a code block is not a link, and a footnote (`[^1]: text`) is not a link target. A target can be in angle brackets, and `%20` in a target is a space. In the rows of the area map in `ARCHITECTURE.md`, a path is a word that has a `/` and ends with `/` or with a file extension. A word is the text between spaces or table bars, without its quotes, backticks, brackets, bold and italic marks, and end punctuation. A file extension is a dot, then 1 to 5 letters or digits with at least 1 letter. A pattern (a word with `<`, `>`, `*`, `{`, or `...`) is not a path. A path that starts with `/`, `~`, or a drive letter (`C:`) is outside the project, and the check does not look for it. Look for the path from the project root, then from the folder of the doc that names it. The check does not read other path words in the docs: folder trees, build output, and history text name paths that correctly do not exist. The reviewer covers those. These missing paths are not failures: a file or folder from this standard that the project has not made yet (the exact name, such as `docs/RESEARCH.md` or `docs/decisions/`; a file inside such a folder is still checked), a path in `test-results/`, and an item on the Not used line. A command is the first code span in a cell of the Command column of the area map, or a line of a code block in `ARCHITECTURE.md` Commands; a line that starts with `#` is a comment, not a command, and a line after a line that ends with `\` is the rest of that command. If the command names a path, that path exists; if it names none, its first word is a program on the PATH of the machine, a file in the project, or a command of the shell (`cd`, `export`, `source`, `.`, `set`, `echo`, `exit`, `test`). A word of the form `NAME=value` before the program is a setting, not the program. The check does not run a command.
5. Every file in `docs/` and its subfolders is a file from this standard (a name in the table of *The documentation files*, or a file inside `docs/decisions/`, `docs/images/`, `docs/plans/`, `docs/handoff/`, or `docs/archive/`), or is on the Kept as is line of `AGENTS.md`. A file from this standard needs no entry in the Docs list. Every other doc file (`.md`, `.txt`, `.rst`, `.adoc`, `.docx`, `.pdf`) in the project root is a file from this standard, `KEEL.md` or one of its `UPGRADING` files, a common repository file (`LICENSE`, `CONTRIBUTING`, `SECURITY`, `CODE_OF_CONDUCT`, with any extension), an older `AI-PROJECT-DOCS-STANDARD.md`, or on the Kept as is line. These `.txt` files are for tools, and are not doc files: `requirements*.txt`, `constraints*.txt`, `robots.txt`, `llms.txt`, and `CMakeLists.txt`. A file that fails is a candidate to absorb (see *The documentation files*). A file whose name starts with a dot is not checked. The check does not scan subfolders such as package READMEs; the AI finds those while it works.
6. The first line of every doc is a header line of the form `> Name: text`. Decision notes and the files on the Kept as is line are not checked. A presentation README is not checked: a `README.md` whose first line with text starts with an HTML tag (`<`, then a letter or `!`) or with an image (`![` or `[![`).
7. No file at the top level of `docs/` has the name of a file from this standard plus a suffix: the name without its extension, then `-`, `_`, a space, or `(`, then more text, in upper or lower case. Examples: `SPEC-v2.md`, `PLAN_old.md`, and `ARCHITECTURE copy.md`. A name that is a file from this standard, such as `DESIGN-GUIDE.html`, is not a failure.
8. Each PROPOSED block older than 14 days, by the date of the machine, is listed (a warning, not a failure). A PROPOSED block with no date, or with a date that does not exist, is also a warning. With version control, accepted text that changed with no PROPOSED block before it is a warning too: the text outside PROPOSED blocks differs from the last commit, and each PROPOSED block of that commit is still in the file. This gives 1 warning for each file, at the first changed line. The Verified line, blank lines, spaces at the ends of a line, and a file that is not in the last commit do not count.
9. No assignment-shaped secret in the docs, in `docs/archive/`, or in `AGENTS.md`, `CLAUDE.md`, and `.github/copilot-instructions.md`: the word `password`, `secret`, `api_key`, or `token`, in upper or lower case, then `=` or `:`, then a value of 8 or more characters with no space, on the same line; or a private key header (`-----BEGIN ... PRIVATE KEY-----`). The word can be part of a longer name, such as `DB_PASSWORD`. Spaces, quotes, backticks, and bold marks around the `=` or `:` are allowed. A placeholder is not a value: a value that starts with `<`, `(`, `{`, or `${`, or with `REPLACE_WITH_`, `CHANGE_ME`, or `YOUR_` in upper or lower case. A line that is not a secret can still fail, because prose can have the form of an assignment. Then the developer decides, and the AI adds the line to the `Checked, not secrets` line in `ARCHITECTURE.md` Testing. An item on that line has the form `path#id`, with commas between the items, and the check skips the line with that id in that file. The id is in the failure text: the first 8 characters of the SHA-256 of the line without the spaces at its ends. So the skip stops when the line changes. Never add a line that has a real secret (rule 7).
10. Each AC has a test, and the area map covers the code. These are warnings, not failures. The test files are the files that the Tests column of the area map names: a file, or every file in a folder. A word in that column is a path as in check 4, or the name of a file, and it exists. The check does not read a file above 1,000,000 bytes, a file or folder below that path whose name starts with a dot, or a link. A test names an AC when its text or its path has the ID, such as `AC-3`: `AC-` in upper case and digits, with no letter or digit before it and no digit after it. A range names each of its IDs: `AC-3 to AC-5` names AC-3, AC-4, and AC-5. Warnings:
    - An AC in `SPEC.md` outside PROPOSED blocks that no test names. An AC needs no test when the Method cell of its row in the Requirement checks table has the word "manual" and does not have "automated" or "both". Without an area map, this part does not run.
    - A test that names an AC that is not in `SPEC.md`: 1 warning for each ID in a file, at its first line. An AC in a PROPOSED block is in `SPEC.md` for this part.
    - A code folder that no row of the area map names. A row names a path when the path exists and is a word in its Code, Entry points, or Tests column, in the same way. A path that starts with `..` is not read. A folder is covered when a row names it or a folder above it. When a row names only a path inside a folder, the check looks at the other folders inside it, to a depth of 3 folders from the project root. These folders are not code folders: `docs/`, `test-results/`, `node_modules/`, `vendor/`, `dist/`, `build/`, `target/`, `venv/`, `__pycache__/`, a folder whose name starts with a dot, each folder that Git or SVN ignores, and each folder that a plain line of `.gitignore` names (a line with no `*`, `?`, `[`, `]`, or `!`). The warning gives the line of the header row of the area map.
11. The docs are fresh. These are warnings, not failures. "Older than 14 days" uses the date of the machine. Warnings:
    - `SPEC.md` or `ARCHITECTURE.md` has no Verified date: no line of the form `Verified: YYYY-MM-DD`. Only a review by the developer sets this date: an as-built review that the developer accepts, or a release. The AI never sets or moves the date to stop a warning.
    - An area changed after its Verified date: with version control, the last commit that changed a path in the Code column of an area map row has a later date. The Verified date of an area is the date in the Verified column of its row, or the Verified date of `ARCHITECTURE.md`: the later of the 2 dates, because a review of the whole file also covers each row. When only 1 of the 2 dates exists, the check uses that date. With SVN, the last change is the newest date of the files and folders in the path, in the time zone of the machine. In a shallow clone (a copy with only the last commits), this part does not run, and the status report says "Not run".
    - A handoff file whose Last updated line has a date older than 14 days. Nobody closed the session, or the file is no longer used.
    - A row of a work board with the Status "In progress", in upper or lower case, and a Started date older than 14 days. A work board is a table in `PLAN.md` or in `docs/plans/*.md` with a Status column and a Started column. A date after today gives no warning.
12. The record is in order. These are warnings, not failures. Warnings:
    - A retired name or ID is in a current doc. The list is in `SPEC.md`, below the heading `### Retired names and IDs`, to the next heading: the first code span of each bullet (the text between 2 backticks) is a retired name or ID. The current docs are `README.md`, `AGENTS.md`, each Markdown file at the top level of `docs/` except `CHANGELOG.md` and `RESEARCH.md`, and each handoff file (`docs/HANDOFF.md` and `docs/handoff/*.md`). The check does not read a file on the Kept as is line, the list itself, or a PROPOSED block. A name matches in the same upper and lower case, with no letter from A to Z, digit, or `_` before it or after it. The check gives 1 warning for each name in each file, at the first line that has the name. A doc that records the rename, such as a work board row, gets the warning until the row moves to `docs/plans/`.
    - `PLAN.md` has more than 150 lines. Move the Done rows of a closed milestone to `docs/plans/M<n>.md` (see the `PLAN.md` template).
    - A bullet below the Open questions heading of `SPEC.md`, outside PROPOSED blocks, has no question ID. A bullet is a line that starts with `- `. The ID is `Q-` and digits at the start of the bullet, with no letter, digit, or `_` after the digits; bold marks around it are allowed.

**Status report:** At the end of each run, the docs check also writes `test-results/status.md`. It gives the developer 1 view of the project, from the docs, with no AI work. It has 4 parts: *Next* (the Next bullets of each handoff file), *Waiting for the developer* (the Waiting bullets of each handoff file with their age, each PROPOSED block with its age, each Blocked row of the work board, the area map rows with the Confidence Inferred or Low, and the number of bullets below the Open questions heading of `SPEC.md`, with their question IDs), *Stale* (the warnings of checks 8 and 11, the carried bullets of check 2, and each part of a check that did not run), and *Release readiness* (the number of ACs in the Requirement checks table whose Result cell starts with "Pass", starts with "Fail", or is not run, and the result of the docs check). When check 1 stops the run, the file says only that there is no report. The 2 reference scripts define the exact text of the file; a script in another language writes the same text. To see the state of the project, the developer says "show the status": run the docs check and show this file.

**Drift report** is a read-only report the AI writes before every release (rule 6) and whenever the developer asks ("run a drift report"). It never blocks and changes nothing. Each finding carries a certainty, and findings are never averaged. *Certain*: a mechanical check proves it. *Evidence*: the AI found it by reading, and the developer confirms it. *Inference*: a guess from dates, not from behavior.

| Finding | Certainty | How found |
|---|---|---|
| A SPEC feature or AC with no code behind it | Evidence | Area map ACs column against the code |
| Code with no SPEC coverage | Evidence | Folders not in any area map row (the docs check, check 10, gives these as warnings), or rows with no ACs |
| An AC with no test, or a test with no AC | Certain | The docs check (check 10) |
| A command, folder, file, or link in the docs that does not exist | Certain | The docs check (paths, links, commands); the reviewer for anything else |
| A doc section older than the code it describes | Inference | The docs check (check 11) for the area map, with version control. For the other sections, the Verified date against the change history: version-control history if any; else the work board Started dates and `CHANGELOG.md`; else "Not run: no change history". Compares dates, not behavior. |

The report goes in the task summary. Lasting findings go to `RESEARCH.md`. At a release, each finding is fixed or accepted by the developer.

## Initialization checklist

After a new setup, a migration, or an upgrade, confirm each item and report any that fail. An item that names a path applies only after that path.

- [ ] `README.md`, `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/PLAN.md`, and `docs/RELEASE-CHECKLIST.md` exist, from the starter templates, unless the developer chose not to use one and it is on the `AGENTS.md` "Not used" line.
- [ ] Every SPEC acceptance criterion has an ID and a matching check in `RELEASE-CHECKLIST.md`. `SPEC.md` has the Glossary and Constraints headings.
- [ ] `ARCHITECTURE.md` has the Environment facts and Operations sections and the area map with a Docs row. The docs check script exists, is listed in the map, and passes. A result of PASS is a pass, also when it has warnings. After a setup, 2 warnings of check 11 are normal: `SPEC.md` and `ARCHITECTURE.md` have no Verified date before the developer's review.
- [ ] `PLAN.md` has the Definition of ready, the Definition of done, the Review checklist, and the work board.
- [ ] A project with a UI has `docs/DESIGN.md` and `docs/DESIGN-GUIDE.html`. A project without one has neither, and the `AGENTS.md` Docs list has no entry for them.
- [ ] `AGENTS.md` is at most 120 lines and 1,200 words, and has the version stamp, the precedence line, and the Project documentation standard, Making changes, Testing, Reporting, Session handoff, and Docs sections, and the Skills section if the project has a skill.
- [ ] `CLAUDE.md` starts with `@AGENTS.md`, and `.github/copilot-instructions.md` (exact name) points to `AGENTS.md`. Neither copies rules from `AGENTS.md`.
- [ ] Every tracker header has the tracker name and `TICKET-# (name of project)` filled in, or keeps the placeholder for the developer. With no tracker, every header has the form `> Project: name`.
- [ ] Every required section that does not apply says why (for example, no authentication in `ARCHITECTURE.md`).
- [ ] Optional files exist only where needed, and each one has its Docs entry if the `AGENTS.md` template has an entry for it. After a new setup or a migration: `docs/HANDOFF.md` was not created, unless a migration or the as-built review wrote to it, and `docs/CHANGELOG.md` was not created, unless a migration moved release history into it.
- [ ] After a new setup or a migration: no PROPOSED blocks exist, unless a migration or the as-built review created them. On every path, each pending PROPOSED block is listed in the report and in `HANDOFF.md` under Waiting.
- [ ] No file contains secrets or customer data, and version control, if the project uses it, excludes `.env` and `test-results/`.
- [ ] After a migration: no Superseded content was migrated, and `docs/archive/INDEX.md` lists every archived file.
- [ ] No existing file was overwritten without the developer's approval, and `KEEL.md` was not deleted, renamed, moved, or modified, except as *The project copy* says (see *The project copy* in `SKILL.md`).
- [ ] `KEEL.md` is in the root folder with this skill's version, unless it is on the `AGENTS.md` "Not used" line or "Kept as is" line, or the report says why the file has another version.

## The stronger checks question (rule 9)

- **Stronger checks (optional):** for a Shared change or a release, the fresh-context reviewer may also test "what if" cases at the edges of the changed logic. Where the project has a mutation testing tool, it may run it on the changed code, to confirm that the new tests have real assertions. The developer decides whether the project uses these checks. Ask once, when you first fill the `ARCHITECTURE.md` Testing section (at setup or upgrade), and record the answer on its Stronger checks line. Show all 3 options, each with its description, and wait for the developer's choice. Do not choose an option for the developer, and do not ask the developer only to confirm 1 option. If the AI tool has an interactive question tool, use it, with 1 choice for each option. If it has no such tool, send this message as plain chat text:

      Optional stronger checks, for Shared changes and releases only:
      1. Not used (most common): the normal tests only.
      2. What-if cases (recommended): the reviewer also tests the edges
         of the changed logic, such as limits, empty values, and times
         that cross midnight. No tool to install; a little more review time.
      3. What-if cases and mutation testing (rare): a tool (such as Stryker for
         JavaScript or mutmut for Python) changes the code on purpose to
         prove that the tests catch it. Needs the tool; much slower.
      Which one (1, 2, or 3)? You can change it later.

  If the developer tells you to continue without a choice, record option 2 and say so in the task summary.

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
