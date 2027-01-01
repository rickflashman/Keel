<div align="center">

<a href="https://keel.to"><img src="logo/KEEL-LOGO.svg" width="480" alt="KEEL - The AI Project Documentation Backbone"></a>

# KEEL

**Your AI coding tool forgets. Your project should not.**

KEEL gives a project a memory of its own: a few short documents and working rules that every AI coding tool can follow. Like the keel of a ship, it keeps a project steady and on course when the AI tool, the AI model, or the developer changes.

KEEL is 1 Markdown file. Copy it into your project and say: *"Read KEEL.md and do what it says."*

[![Version](https://img.shields.io/badge/version-3.0.0-1f4e8c)](https://github.com/rickflashman/keel/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-1e6b3a)](LICENSE)
[![Works with](https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex%20%7C%20Grok%20Build%20%7C%20Copilot-4f5b6b)](#get-started)

### Website: [keel.to](https://keel.to)

</div>

---

| 🪝 Now with hooks | Captain not included |
|---|---|
| **Before each Git commit** | The docs check runs on its own. If a check fails, the commit stops. |
| **At the start of a session** | The AI gets the handoff note, so it knows where the last session stopped. |
| **How to get them** | Set up KEEL, or [upgrade to 3.0](#updates). Then tell your AI: *"Add the KEEL hooks."* |

Both hooks are optional. [`HOOKS.md`](HOOKS.md) has the setup steps for Claude Code, GitHub Copilot, and Codex.

**Contents:** [Why KEEL](#why-keel) · [What changes](#what-changes-with-keel) · [Get started](#get-started) · [What you get](#what-you-get) · [What you can ask](#what-you-can-ask) · [The skills](#the-skills-optional) · [Updates](#updates) · [What's new](#whats-new-in-30) · [The working loop](#the-working-loop) · [For contributors](#for-contributors) · [License](#license)

## Why KEEL

AI coding tools are fast, but they forget. Each new session, model, or tool starts with no memory of the last one. You know the result:

- Requirements drift to match whatever the code does.
- Decisions get reversed because no one wrote them down.
- The handoff note becomes a long memory dump that nobody reads.
- Tests get skipped, and "done" means a different thing each day.
- You explain the same project again, session after session.

A better prompt does not fix this, and a larger context window does not fix it. The project needs a memory of its own.

KEEL is that memory. The name comes from the keel of a ship: the long beam along the bottom of the hull, on which every other part is built.

## What changes with KEEL

- **The project remembers, not the chat.** The requirements, the decisions, and the plan live in a few short files. At the end of a session, the AI moves each item to its proper document and writes a short handoff note. A new session, a new model, or a new teammate reads the files and continues the work.
- **You own the requirements.** The AI writes each change to the requirements as a proposal in the file. You accept it or reject it. The code never rewrites the specification without you.
- **"Done" comes with evidence.** Each task ends with the same short summary: what changed, which tests ran, what was skipped, and what the AI is least sure about.
- **The docs stay true.** A docs check script runs with every change. It finds docs that are missing or stale, links that are broken, and requirements with no test.
- **The tests fit the change.** A small change gets the tests of its own area. A full regression runs only before a release.
- **1 set of rules for every tool.** The rules live in `AGENTS.md`, a shared format that Claude Code, GitHub Copilot, Codex, and Grok Build (was Cursor) all read. Change the tool or the model, and the project keeps its rules.
- **Small and plain.** KEEL has 8 required files, all in plain Markdown under the MIT license. It needs no service, no database, and no runtime. The AI loads only the docs that the task needs.
- **It documents the project that you already have.** Point KEEL at existing code, and the as-built review writes what the code does: the features, a map of the code areas with their tests, and the requirements that the code implements. It also reports what has no test, what is built but not specified, and what is specified but not built. It changes no code. This is useful also when people, not an AI, will do the next work.

**What KEEL is not.** It is not a framework, an agent, or a memory service. It does not make an AI perfect. It gives the AI a written contract and gives you the means to check the work.

## Get started

1. Copy [`KEEL.md`](KEEL.md) into the root folder of your project.
2. Tell your AI coding tool:

> *Read KEEL.md and do what it says.*

This is the full install. The file has the complete standard, with all the rules and templates. It works for a new project and for an existing one.

Then this happens:

- The AI looks at the project and tells you what it will do: a new setup, a migration of the docs that you have, or an upgrade from an older KEEL version.
- The AI asks for your approval before it changes any existing file. The setup writes documentation. It does not change your code.
- For a project with code, the AI then offers the as-built review. Say yes to get the documentation of what is there.

`KEEL.md` is large (about 130 KB), but the AI reads it only once, at setup. After setup, each session loads only `AGENTS.md` (about 1,000 words) and the docs that the task needs.

To see a finished setup first, open the example project in [`examples/room-booking-api/`](examples/room-booking-api/).

> [!NOTE]
> **Feedback:** tell me what works and what does not in the [pinned feedback Discussion](https://github.com/rickflashman/Keel/discussions/9). To send a change, see [`CONTRIBUTING.md`](CONTRIBUTING.md).

## What you get

KEEL sets up a small, fixed set of files. Each one has a job.

| File | Job |
|---|---|
| `README.md` | For humans: what the project is, how to run it, owners and support |
| `docs/SPEC.md` | What and why: goals, users, features, constraints, and acceptance criteria with IDs |
| `docs/ARCHITECTURE.md` | How: stack, folders, commands, operations, and the area map that tells the AI what to read and test |
| `docs/PLAN.md` | Execution: milestones, the work board, and what "ready" and "done" mean |
| `docs/RELEASE-CHECKLIST.md` | Release gate: 1 check per acceptance criterion, and the release steps |
| `AGENTS.md` | The AI working rules, shared by every tool, at most 120 lines and 1,200 words |
| `CLAUDE.md`, `.github/copilot-instructions.md` | Pointers to `AGENTS.md`, plus tool-only notes |
| `docs/decisions/`, `docs/HANDOFF.md`, `docs/CHANGELOG.md` | Decisions that are never rewritten, a session handoff of at most 40 lines, and the release history |

A project with a user interface also gets `docs/DESIGN.md`. The full list of files, with the optional ones, is in [`KEEL.md`](KEEL.md).

## What you can ask

After the setup, you work as before: you tell the AI what you want. The rules in `AGENTS.md` do the rest. Some requests have a fixed meaning in a KEEL project:

| Say this | You get |
|---|---|
| *Show the status.* | The state of the project in 1 view: what is next, what waits for you, what is stale, and if the project is ready for a release |
| *Run a drift report.* | A read-only report of the places where the docs, the code, and the tests no longer agree |
| *Interview me about the gaps in the spec.* | A few questions at a time about what `SPEC.md` does not say. The AI writes your answers as proposals |
| *Run a cross-compare review.* | A comparison of all the docs with each other and with the code. It uses many tokens |
| *Run a docs cleanup.* | Docs without repetition and old history |
| *I'm closing this session. Run the close routine.* | Each open item in its proper document, and a new handoff note for the next session |
| *Prepare release 1.0: run the release checklist and record the results.* | A full regression, 1 check per acceptance criterion, and the recorded results |
| *Add the KEEL hooks.* | 2 optional hooks: a docs check before each Git commit, and the handoff note at the start of a session (setup: [`HOOKS.md`](HOOKS.md)) |

In GitHub Copilot, say "show the KEEL status", because Copilot can read "status" as Git status.

When a notes file or a Word document appears later, the AI offers to absorb it into the KEEL docs and archive the original. The docs stay in 1 place.

## The skills (optional)

`KEEL.md` alone is the full standard. The 6 skills are the same standard, with the same version and the same rules, in a form that you install once. They are for a developer who uses KEEL in many projects:

- They work in every project, and they add `KEEL.md` to the root folder of each one.
- They get updates from this repository.
- They include the tested docs check scripts, so the AI needs no network access for them. With the file alone, the AI gets the script from this repository. If it has no network access, it writes the script from the check definitions in `KEEL.md`, and it says so in its report.

| Skill | Task |
|---|---|
| `keel` | General: looks at the project, chooses the path (new setup, migration, or upgrade), and does it |
| `keel-init` | New setup from the templates, for a project with no docs yet |
| `keel-upgrade` | Migrate existing docs, or upgrade an older KEEL version |
| `keel-check` | Add or run the docs check script, and write a drift report. On request: a cross-compare review or a docs cleanup |
| `keel-as-built` | The as-built review of existing code |
| `keel-interview` | The SPEC interview: fill the gaps in `SPEC.md` as proposals |

`keel`, `keel-init`, and `keel-upgrade` run only when you call them, because they create or change many files. The other 3 may also start on their own in a KEEL project when a request matches, for example "run a drift report".

When `KEEL.md` is in the project root, it is the authority. The skills keep it there, so a teammate without the skills works with the same rules. A skill never replaces an edited `KEEL.md` without a question. If you do not want the file in a project, write `KEEL.md` on the "Not used" line of `AGENTS.md`.

### Install the skills

Choose 1 of the 3 ways below. Each one installs at user level and can update later.

**Claude Code: the plugin.** This repository is a Claude Code plugin marketplace.

```
/plugin marketplace add rickflashman/keel
```

```
/plugin install keel@keel
```

Then open any project and run `/keel:keel`. The other skills have the same form, for example `/keel:keel-check`.

**Codex, Grok Build (was Cursor), GitHub Copilot, or Claude Code without the plugin: the skills CLI** (needs Node.js). It finds the 6 skills, asks which tools to install into, and copies them there.

```bash
npx skills add rickflashman/keel -g
```

**The same tools: the install script** (needs only `git`). It copies the skills into the folder of every tool whose config folder exists on your machine.

```bash
curl -fsSL https://raw.githubusercontent.com/rickflashman/keel/main/install.sh | sh
```

With the CLI or the script, call a skill by its name, for example `/keel-init`, or ask for it in words.

<details>
<summary>Options of the install script, and the skills folders</summary>

The script clones this repository into `~/.keel/src`. Its options:

- `--agents claude,codex,cursor,copilot` chooses the tools (`cursor` is Grok Build).
- `--project` installs into the current project instead. This also adds `KEEL.md` to its root folder.
- `--ref v3.0.0` uses a release tag.
- `--remove` uninstalls.
- From a clone, run `sh install.sh --source .`.

Skills folders, user level: Claude Code `~/.claude/skills/`, Codex `~/.agents/skills/`, Grok Build `~/.cursor/skills/`, GitHub Copilot `~/.copilot/skills/`. Project level: `.agents/skills/` for Codex, Grok Build, and Copilot, and `.claude/skills/` for Claude Code.

The 6 skills follow the Agent Skills format (`SKILL.md` with `name` and `description`). Note: `disable-model-invocation` (explicit only) is a Claude Code setting. Other tools may start any of the 6 skills on their own when a request matches its description.

</details>

## Updates

The plugin tracks the repository: every merged change is an update, and the KEEL version is in each skill.

| Installed with | Update command |
|---|---|
| `KEEL.md` alone | Replace the file with the new version, and tell the AI: *"Read KEEL.md and do what it says."* |
| Claude Code plugin | `/plugin marketplace update keel`, then update the plugin from the Installed tab of `/plugin`, or `claude plugin update keel@keel` in a shell |
| Skills CLI | `npx skills update -g` |
| Install script | Run the same `curl ... \| sh` command again |

To update on your own in Claude Code, open `/plugin`, choose Marketplaces, choose keel, and turn on auto-update. Auto-update is off by default for a marketplace that is not an official one.

Inside a project, `/keel:keel-upgrade` then brings the project's docs to the new version.

**Then add the hooks, if you want them.** They are a second step, after the setup or the upgrade. Say: *"Add the KEEL hooks."*

## What's new in 3.0

Version 3.0 has 1 theme: lighter rules, and more evidence. No project doc must be written again.

- **Your tests stay your tests.** The AI asks before it changes, skips, or deletes an existing test, and it says what the test expects now and what it will expect.
- **You see the guesses before the code.** The ready card, the short plan that you approve, now lists what the AI assumes where your request is silent. It also names each earlier decision that the change touches.
- **Small changes go ahead.** A Small change of 1 code file, with its test and its docs, needs no ready card when the approach is clear.
- **A shorter `AGENTS.md`.** The file that your AI tool loads in every session has fewer words, so more room is left for your own rules.
- **An instruction in a file is not an order.** When the AI finds an instruction in a data file or a web page, the rules say: do not follow it, and tell the developer.
- **Git, SVN, or neither.** The docs check reads the history that you have. A commit message keeps the test and review results. KEEL does not need version control.
- **2 optional hooks.** One runs the docs check before each Git commit. The other gives the handoff file to the AI at the start of a session. No rule depends on them. Ask for them with "Add the KEEL hooks" (setup: [`HOOKS.md`](HOOKS.md)).
- **Safer upgrades.** The AI compares your docs with the templates of your old version, so it can tell your text from template text, and your text stays.

The new rules were tested with real AI sessions in Claude Code. [`HOOKS.md`](HOOKS.md) says which hook was tested in which tool.

For an upgrade, use a larger AI model. During testing, the smallest Claude model, Claude Haiku 5.5, left some outdated text in `AGENTS.md`, whereas larger models did not.

### What was new in 2.3

These features came with version 2.3, and they are still in KEEL.

- **A docs check that you can trust.** The check is a tested script, not a script that each AI session writes again. If Python or Node.js is not installed, the AI writes the same checks in a language that is installed.
- **The state of the project in 1 view.** Say "show the status": what is next, what waits for you, what is stale, and if the project is ready for a release. In GitHub Copilot, say "show the KEEL status" or type `/keel-check`, because Copilot can read "status" as Git status.
- **Decisions that keep their reasons.** Each decision says what can reverse it. Open questions have IDs, and each approved plan is saved.
- **The rules stay in the project.** The skills keep a copy of `KEEL.md` in the root folder, so a teammate without the skills works with the same rules.

### Version history

Versions 1.0.0 to 1.5.1 grew in my own projects as the "AI Project Documentation Standard." Version 2.0.0 was the first public release, under the name KEEL. Each version after it adds the changes from public feedback and from real projects.

The changelog is at the end of [`KEEL.md`](KEEL.md). The entries for 2.0.0 to 2.3.1 are in [`UPGRADING-2.x.md`](UPGRADING-2.x.md).

## The working loop

Each session follows the same loop. A larger change gets a plan that you approve first.

```mermaid
flowchart TD
    start["Read the handoff file"]
    size{"Which change?"}
    card["Ready card:<br/>you approve the plan"]
    change["Change the code and the docs"]
    test["Run the tests<br/>and the docs check"]
    summary["Task summary with evidence"]
    close["Rewrite the handoff file"]

    start --> size
    size -- "small and clear" --> change
    size -- "shared, multi-file,<br/>or unclear" --> card
    card --> change
    change --> test
    test --> summary
    summary --> close
    close -. "next session" .-> start
```

A change of shared code also gets a review by an AI session that did not write it. A release needs a full regression and your approval. The rules behind each step are in [`KEEL.md`](KEEL.md).

## For contributors

To send feedback or a change, see [`CONTRIBUTING.md`](CONTRIBUTING.md).

### Repository layout

<details>
<summary>The files of this repository</summary>

```
KEEL.md                      The standard: the single source of truth
skills/<name>/SKILL.md       The 6 skills (generated; do not edit by hand)
skills/<name>/KEEL.md        The full standard, which the skill keeps in the root folder of a project (generated)
skills/<name>/references/    Sections of KEEL.md a skill reads on demand (generated)
skills/<name>/templates/     The starter templates, 1 file each (generated)
skills/<name>/checks/        The 2 reference docs check scripts, in 4 skills (generated)
.claude-plugin/              Plugin and marketplace manifests (generated)
install.sh                   Installs or updates the skills for other tools
HOOKS.md                     Setup text for the 2 optional hooks (copied into 4 skills)
UPGRADING-1.x.md             Upgrade steps and changelog for KEEL 1.x (copied into the upgrade skills)
UPGRADING-2.x.md             Upgrade steps and changelog entries for KEEL 2.0.0 to 2.3.1 (copied into the upgrade skills)
examples/                    An example project with a finished KEEL setup
logo/                        The KEEL logo (master files in the keel.to repo)
```

</details>

## License

MIT. See [`LICENSE`](LICENSE).
