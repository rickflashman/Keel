<div align="center">

<a href="https://keel.to"><img src="logo/KEEL-LOGO.svg" width="480" alt="KEEL - The AI Project Documentation Backbone"></a>

# KEEL

**Your AI coding tool forgets. Your project should not.**

KEEL is a documentation and working standard for AI-developed projects. Like the keel of a ship, it keeps a project steady and on course when the AI tool, the AI model, or the developer changes.

[![Version](https://img.shields.io/badge/version-2.3.1-1f4e8c)](https://github.com/rickflashman/keel/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-1e6b3a)](LICENSE)
[![Works with](https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex%20%7C%20Cursor%20%7C%20Copilot-4f5b6b)](#install)

### Website: [keel.to](https://keel.to)

</div>

---

**Contents:** [Why KEEL](#why-keel) · [What's new](#whats-new-in-23) · [Quick start](#quick-start) · [What you get](#what-you-get) · [The 6 skills](#the-6-skills) · [Install](#install) · [Updates](#updates) · [File or skill?](#file-or-skill) · [Repository layout](#repository-layout) · [Releasing](#releasing-a-new-version) · [Contributing](CONTRIBUTING.md) · [License](#license)

## Why KEEL

AI coding tools are fast, but they forget. Each new session, model, or tool starts with no memory of the last one. You know the result:

- Requirements drift to match whatever the code does.
- Decisions get reversed because no one wrote them down.
- The handoff note becomes a long memory dump that nobody reads.
- Tests get skipped, and "done" means a different thing each day.
- You explain the same project again, session after session.

A better prompt does not fix this, and a larger context window does not fix it. The project needs a memory of its own.

A ship's keel is the long beam along the bottom of the hull. Every other part is built on it, and it keeps the ship on course. KEEL is that beam for an AI-developed project: a small set of documents and working rules that every AI coding tool can follow.

**What changes with KEEL**

- **The project remembers, not the chat.** The requirements, the decisions, and the plan live in a few short files. A new session, a new model, or a new teammate reads them and continues the work.
- **You own the requirements.** The AI proposes each change to the requirements in the file. You accept it or reject it. The code never rewrites the specification without you.
- **"Done" comes with evidence.** Each task ends with the same short summary: what changed, which tests ran, what was skipped, and what the AI is least sure about. A docs check script runs with every change and finds docs that are missing or stale, links that are broken, and criteria with no test.
- **1 set of rules for every tool.** The rules live in `AGENTS.md`, a shared format that Claude Code, GitHub Copilot, Codex, and Cursor all read. Change the tool or the model, and the project keeps its rules.
- **Small by design.** 8 required files. An `AGENTS.md` of at most 1,200 words. A session handoff of at most 40 lines. The AI loads only the docs that the task needs.
- **Nothing that you must install, nothing to lock you in.** KEEL is plain Markdown under the MIT license. It needs no service, no database, and no runtime.
- **It documents the project that you already have.** Point KEEL at existing code, and the as-built review writes what the code does: the list of features, a map of the code areas with their tests, and the requirements that the code implements, for your review. It also reports what has no test, what is built but not specified, and what is specified but not built. It changes no code. This is useful also when people, not an AI, will do the next work.
- **Start with 1 file and 1 sentence.** Copy `KEEL.md` into a project and say: *"Read KEEL.md and do what it says."* It works for a new project and for an existing one, and the AI asks before it changes an existing file.

**What KEEL is not.** It is not a framework, an agent, or a memory service. It does not make an AI perfect. It gives the AI a written contract and gives you the means to check the work.

The full standard is one file: [`KEEL.md`](KEEL.md). It is both a guide for developers and a setup prompt for AI coding assistants.

**Version history:** versions 1.0.0 to 1.5.1 grew in my own projects as the "AI Project Documentation Standard." Version 2.0.0 was the first public release, under the name KEEL. Each version after it adds the changes from public feedback and from real projects. The changelog is at the end of [`KEEL.md`](KEEL.md).

> [!NOTE]
> **Feedback:** tell me what works and what does not in the [pinned feedback Discussion](https://github.com/rickflashman/Keel/discussions/9). To send a change, see [`CONTRIBUTING.md`](CONTRIBUTING.md).

## What's new in 2.3

Version 2.3 has 1 theme: trust the checks, and keep the record. Every change adds to a project, so no project doc must be written again.

- **A docs check that you can trust.** The check is now a tested script, not a script that each AI session writes again. It gives the same result in each project.
- **No runtime to install.** If Python or Node.js is installed, the project uses the tested script. If not, the AI writes the same checks in a language that is installed.
- **It finds what goes stale.** 3 new checks find a requirement with no test, code that changed after your last review, an old handoff, and a retired name that is still in use.
- **The state of the project in 1 view.** Say "show the status": what is next, what waits for you, what is stale, and if the project is ready for a release. In GitHub Copilot, say "show the KEEL status" or type `/keel-check`, because Copilot can read "status" as Git status.
- **Decisions that keep their reasons.** Each decision says what can reverse it. Open questions have IDs, and each approved plan is saved.
- **A review that is harder to persuade.** The reviewer gets the work, not the argument of the author. Each task names the 1 thing that the AI is least sure about.
- **2.3.1: the rules stay in the project.** The skills now keep a copy of `KEEL.md` in the root folder. A teammate who does not have the skills opens the project and works with the same rules.
- **Fewer false alarms.** The secrets check accepts placeholders, and it remembers the lines that you checked.

## What's new in 2.2

- **1 upgrade rule.** The AI reads the changelog and compares each file with its current template. `KEEL.md` has no steps for each version.
- **Smaller skills and a smaller `AGENTS.md`.** The main skill has about 53% fewer words than in 2.1.2, and the `AGENTS.md` template about 14% fewer.
- **Personal rules files stay personal.** A file such as `~/.claude/CLAUDE.md` is not migrated, and it does not override the project docs.
- **2.2.1: clearer questions.** The AI asks the setup questions with the question tool of the AI tool, and each ready card ends with an approval question.

## What's new in 2.1

- **Handoffs cannot hide old work.** The docs check finds a handoff note that is copied into the next session with a new date.
- **Docs stay in one place.** A notes file or a Word document that appears later moves into the KEEL docs and is archived.
- **2 reviews on request:** a cross-compare review of the docs and the code, and a docs cleanup.
- **Easier to learn:** an [example project](examples/room-booking-api/), and clearer wording.

The full history of each version is in the changelog at the end of [`KEEL.md`](KEEL.md); the entries for 2.0.0 to 2.1.2 are in [`UPGRADING-2.x.md`](UPGRADING-2.x.md). To upgrade a project from an earlier version, run `/keel:keel-upgrade`, or tell the AI: *"Read KEEL.md and do what it says."*

## The working loop

Each session follows the same loop. The class of a change sets how much plan, test, and review it needs.

```mermaid
flowchart TD
    start["Start routine<br/>Read the handoff file and the work board.<br/>State the next action."]
    classify{"Classify the change"}
    small["Small<br/>Change directly"]
    card["Shared<br/>Write the ready card"]
    approve{"Developer<br/>approves?"}
    change["Change the code and the docs<br/>in the same task.<br/>SPEC and DESIGN: PROPOSED blocks only."]
    test["Test<br/>Targeted or affected tests,<br/>and the docs check"]
    review["Shared only<br/>Fresh-context review"]
    summary["Task summary<br/>Every claim carries evidence"]
    more{"More work in<br/>this session?"}
    close["Close routine<br/>Route each item to its doc.<br/>Rewrite the handoff file."]
    release["Release<br/>Release checklist, full regression,<br/>human approval"]

    start --> classify
    classify -- "1 area, no shared code" --> small
    classify -- "shared code, several files,<br/>or unclear approach" --> card
    classify -- "a release" --> release
    card --> approve
    approve -- "no: change the card" --> card
    approve -- "yes" --> change
    small --> change
    change --> test
    test -- "fails" --> change
    test -- "passes" --> review
    review --> summary
    release --> summary
    summary --> more
    more -- "yes" --> classify
    more -- "no" --> close
    close -. "next session, tool, or developer" .-> start
```

The rules behind each step are in [`KEEL.md`](KEEL.md): the start and close routines (rule 5), the risk classes, the ready card (rule 10), progressive tests (rule 9), and the task summary (rule 11).

## Quick start

**Option A. Put the file in your project.** Copy `KEEL.md` into the project root and tell your AI coding agent:

> *Read KEEL.md and do what it says.*

This 1 file is enough. For the docs check, the AI gets the tested script from this repository when it has network access. If it has none, it writes the script from the check definitions in `KEEL.md`, and it says so in its report.

**Option B. Install the skills once, use them everywhere.** In Claude Code:

```
/plugin marketplace add rickflashman/keel
```

```
/plugin install keel@keel
```

Then open any project and run `/keel:keel`. For other tools, see [Install](#install). The skills include the tested docs check scripts, so the AI needs no network access for them.

Both options work for new and existing projects. The AI asks for your approval before it changes any existing file. For a project with code, the AI offers the as-built review after the setup: say yes to get the documentation of what is there.

## What you get

KEEL sets up a small, fixed set of files. Each one has a job.

| File | Job |
|---|---|
| `README.md` | For humans: what the project is, how to run it, owners and support |
| `docs/SPEC.md` | What and why: goals, users, glossary, features, constraints, acceptance criteria with IDs |
| `docs/ARCHITECTURE.md` | How: stack, folders, commands, data model, operations, and the area map that tells the AI what to read and test |
| `docs/PLAN.md` | Execution: milestones, the work board, Definition of ready, Definition of done |
| `docs/RELEASE-CHECKLIST.md` | Release gate: one check per acceptance criterion, and the release steps |
| `AGENTS.md` | The AI working rules, shared by every tool, at most 120 lines and 1,200 words |
| `CLAUDE.md`, `.github/copilot-instructions.md` | Pointers to `AGENTS.md`, plus tool-only notes |
| `docs/decisions/`, `docs/HANDOFF.md`, `docs/CHANGELOG.md` | Decisions that are never rewritten, a 40-line session handoff, and the release history |

To see a finished setup, open the example project in [`examples/room-booking-api/`](examples/room-booking-api/).

And a few habits the rules enforce:

- 🔒 **Humans own the requirements.** The AI proposes SPEC and DESIGN changes as `PROPOSED` blocks in the file. You accept or reject them.
- 🧪 **Test progressively.** Targeted tests by default, a full regression only before a release. A docs check script runs with every change.
- 📋 **Every claim carries evidence.** Each task ends with a fixed summary: what changed, what ran, what was proposed, what was skipped.
- 🤝 **Clean handoffs.** A close routine routes each item to its proper document and rewrites the handoff file. Nothing is copied forward, and the docs check catches a bullet that is carried again with a new date.
- 🧹 **Docs stay in one place.** A notes file or Word document that appears later can be absorbed into the KEEL docs and archived. On request, a cross-compare review finds docs that disagree, and a docs cleanup removes repetition and old history.

## The 6 skills

The same standard, packaged as skills you install once at user level. They work in every project, and they keep a copy of `KEEL.md` in its root folder.

| Skill | Task |
|---|---|
| `keel` | General: looks at the project, chooses the path (new setup, migration, or upgrade), and does it |
| `keel-init` | New setup from the templates, for a project with no docs yet |
| `keel-upgrade` | Migrate existing docs, or upgrade an older KEEL version |
| `keel-check` | Add or run the docs check script, and write a drift report. On request: a cross-compare review of all docs and the code, or a docs cleanup |
| `keel-as-built` | The as-built review of existing code: area map, SPEC from code, differences and health |
| `keel-interview` | The SPEC interview: fill the gaps in `SPEC.md` as PROPOSED blocks |

`keel`, `keel-init`, and `keel-upgrade` run only when you call them, because they create or change many files. The other 3 may also start on their own in a KEEL project when a request matches, for example "run a drift report".

A few prompts to try in a KEEL project:

> *Run a drift report.*
> *Run a cross-compare review.* (reads all docs and the code, so it uses many tokens)
> *Run a docs cleanup.*
> *Interview me about the gaps in the spec.*
> *I'm closing this session. Run the close routine.*
> *Prepare release 1.0: run the release checklist and record the results.*

## Install

### Claude Code (plugin, with updates)

This repository is a Claude Code plugin marketplace. Install once at user level:

```
/plugin marketplace add rickflashman/keel
```

```
/plugin install keel@keel
```

Then call the skills as `/keel:keel`, `/keel:keel-init`, `/keel:keel-upgrade`, `/keel:keel-check`, `/keel:keel-as-built`, and `/keel:keel-interview`.

### Codex, Cursor, GitHub Copilot, or Claude Code without the plugin

The 6 skills follow the Agent Skills format (`SKILL.md` with `name` and `description`), which these tools read from their own skills folders. Two ways to install, both at user level, both able to update later:

**With the skills CLI** (needs Node):

```bash
npx skills add rickflashman/keel -g
```

It finds the 6 skills in `skills/`, asks which tools to install into, and copies them there.

**With the install script** (needs only `git`):

```bash
curl -fsSL https://raw.githubusercontent.com/rickflashman/keel/main/install.sh | sh
```

It clones this repository into `~/.keel/src`, then copies the skills into the folder of every tool whose config folder exists on your machine. Options: `--agents claude,codex,cursor,copilot` to choose the tools, `--project` to install into the current project instead (this also adds `KEEL.md` to its root folder), `--ref v2.3.1` for a release tag, and `--remove` to uninstall. From a clone, run `sh install.sh --source .`.

Skills folders, user level: Claude Code `~/.claude/skills/`, Codex `~/.agents/skills/`, Cursor `~/.cursor/skills/`, GitHub Copilot `~/.copilot/skills/`. Project level: `.agents/skills/` for Codex, Cursor, and Copilot, and `.claude/skills/` for Claude Code.

Call a skill by its name, for example `/keel-init`, or ask for it in words. Note: `disable-model-invocation` (explicit only) is a Claude Code setting; other tools may start any of the 6 skills on their own when a request matches its description.

## Updates

The plugin tracks the repository: every merged change is an update, and the KEEL version is in each skill.

| Installed with | Update command |
|---|---|
| Claude Code plugin | `/plugin marketplace update keel`, then update the plugin from the Installed tab of `/plugin`, or `claude plugin update keel@keel` in a shell |
| Skills CLI | `npx skills update -g` |
| Install script | Run the same `curl ... \| sh` command again |

To update on your own in Claude Code, open `/plugin`, choose Marketplaces, choose keel, and turn on auto-update. Auto-update is off by default for a marketplace that is not an official one.

Inside a project, `/keel:keel-upgrade` then brings the project's docs to the new version.

## File or skill?

Both forms carry the same version and the same rules.

| Form | How it works | Best for |
|---|---|---|
| **File** | Put `KEEL.md` in the project root and tell the AI: *"Read KEEL.md and do what it says."* | A single project, or a team that wants the standard in the repository |
| **Skill** | Install the 6 KEEL skills once at user level. They add `KEEL.md` to each project. | A developer who applies KEEL to many projects and wants updates from this repository |

When `KEEL.md` is in the project root, it is the authority. The skills keep it there, so a developer without the skills works with the same rules. A skill never replaces an edited `KEEL.md` without a question. If you do not want the file in a project, write `KEEL.md` on the "Not used" line of `AGENTS.md`.

**Token cost:** `KEEL.md` is large (about 125 KB). An AI reads it once, at setup. After setup, each session loads only `AGENTS.md` (about 1,000 words) and the docs it needs for the task. The skills read sections of the standard only when they need them.

## Repository layout

```
KEEL.md                      The standard: the single source of truth
skills/<name>/SKILL.md       The 6 skills (generated; do not edit by hand)
skills/<name>/KEEL.md        The full standard, which the skill keeps in the root folder of a project (generated)
skills/<name>/references/    Sections of KEEL.md a skill reads on demand (generated)
skills/<name>/templates/     The starter templates, 1 file each (generated)
skills/<name>/checks/        The 2 reference docs check scripts, in 4 skills (generated)
.claude-plugin/              Plugin and marketplace manifests (generated)
install.sh                   Installs or updates the skills for other tools
UPGRADING-1.x.md             Upgrade steps and changelog for KEEL 1.x (copied into the upgrade skills)
UPGRADING-2.x.md             Upgrade steps and changelog entries for KEEL 2.0.0 to 2.1.2 (copied into the upgrade skills)
examples/                    An example project with a finished KEEL setup
logo/                        The KEEL logo (master files in the keel.to repo)
```

## License

MIT. See [`LICENSE`](LICENSE).
