# KEEL optional hooks

A hook runs a command at a fixed event. No KEEL rule depends on a hook: a project can have none, 1, or both. Add a hook only when the developer asks.

| Hook | Event | What it does | Works in |
|---|---|---|---|
| Pre-commit | Before each Git commit | Runs the docs check, and stops the commit when a check fails | Each AI tool, and no AI tool. Not with SVN or with no version control |
| Session start | A session of the AI tool starts. In some tools also after a resume, a clear, or a compaction | Gives `docs/HANDOFF.md` to the AI | The AI tools below |

Rules for the AI that adds a hook:

1. If the config file or the hook file exists, add to it. Do not replace it. Ask the developer first.
2. Run the command 1 time by hand, and look at the output.
3. Write the hook and its file on the Optional hooks line of `docs/ARCHITECTURE.md`, Testing.
4. Tell the developer the trust step of the AI tool.

## Pre-commit hook

Make the file `.git/hooks/pre-commit`, with the docs check command of the project:

```sh
#!/bin/sh
# Runs the KEEL docs check. A failed check stops the commit.
exec python3 scripts/check-docs.py
```

- On macOS and Linux, run `chmod +x .git/hooks/pre-commit`. On Windows, use `py` in place of `python3`.
- Git does not share this file. Each developer adds it 1 time in each clone. If the project has a shared hook tool or sets `core.hooksPath`, add the command there.
- The check reads the files in the folder, not only the files of the commit.
- `git commit --no-verify` skips the hook. The AI uses it only when the developer asks.

## Session start hook

The 3 blocks have different output forms, so use the block of your tool. Put the hook in only 1 config file: GitHub Copilot can also read the Claude Code file, and then the hook runs 2 times. When `docs/HANDOFF.md` does not exist, the command prints nothing. The hook does not print the files in `docs/handoff/`.

A hook runs only after you trust it. Trust the folder (and in Codex, the hook), then start a new session. Without trust, some tools skip the hook with no message.

Start the AI tool in the root folder of the project. In a subfolder, the hook can do nothing, with no message.

### Claude Code

`.claude/settings.json`:

```json
{
  "hooks": {
    "SessionStart": [
      { "hooks": [ { "type": "command", "command": "cat \"$CLAUDE_PROJECT_DIR/docs/HANDOFF.md\" 2>/dev/null || true" } ] }
    ]
  }
}
```

On Windows, this command needs Git Bash (part of Git for Windows).

### GitHub Copilot

`.github/hooks/keel.json`:

```json
{
  "version": 1,
  "hooks": {
    "sessionStart": [
      {
        "type": "command",
        "bash": "python3 -c \"import json,os;p='docs/HANDOFF.md';t=open(p,encoding='utf-8').read() if os.path.isfile(p) else '';t and print(json.dumps({'hookSpecificOutput':{'hookEventName':'SessionStart','additionalContext':t},'additionalContext':t}))\"",
        "powershell": "py -c \"import json,os;p='docs/HANDOFF.md';t=open(p,encoding='utf-8').read() if os.path.isfile(p) else '';t and print(json.dumps({'hookSpecificOutput':{'hookEventName':'SessionStart','additionalContext':t},'additionalContext':t}))\"",
        "timeoutSec": 30
      }
    ]
  }
}
```

In the GitHub Copilot app, use a session in the project folder, not a project chat.

### Codex

`.codex/hooks.json`:

```json
{
  "hooks": {
    "SessionStart": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python3 -c \"import json,os;p='docs/HANDOFF.md';t=open(p,encoding='utf-8').read() if os.path.isfile(p) else '';t and print(json.dumps({'hookSpecificOutput':{'hookEventName':'SessionStart','additionalContext':t}}))\"",
            "commandWindows": "py -c \"import json,os;p='docs/HANDOFF.md';t=open(p,encoding='utf-8').read() if os.path.isfile(p) else '';t and print(json.dumps({'hookSpecificOutput':{'hookEventName':'SessionStart','additionalContext':t}}))\"",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
```

Review and trust the hook with `/hooks`. A changed hook needs a new review.

### Without Python

GitHub Copilot needs a JSON output. For Codex, KEEL tested only a JSON output. So these 2 commands use Python. If the project has only Node.js, write the same command with `node -e`. The output must be the same.

### What was tested

| Tool | Tested |
|---|---|
| Claude Code (Linux) | This block. The place of the file and the trust step: with a test script, also on Windows |
| GitHub Copilot (command line and app, Windows) | This output, from a test script. Not tested: this short command |
| Codex (command line, Windows) | This output, from a test script. Not tested: this short command, and the Codex app |
| Grok Build (was Cursor) | Not tested: https://docs.grok.com/build/agents-window/hooks |
| Gemini CLI | Not tested: https://geminicli.com/docs/hooks/reference/ |
| Devin Desktop (was Windsurf) | Not tested: https://docs.devin.ai/cli/extensibility/hooks/overview |

The test date is 2026-12. The config formats can change: if a hook does not run, read the hook page of the tool.

There is no hook at the end of an AI turn. The working rules already tell the AI to run the docs check with each change, and in the tests the AI did this without a hook.
