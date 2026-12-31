# Contributing to KEEL

Thank you for your help. This file tells you how to give feedback and how to send a change.

## Feedback, questions, and bugs

This repository uses GitHub Discussions, not issues.

- For general feedback and bug reports, use the pinned Discussion [Feedback on KEEL 2.0](https://github.com/rickflashman/Keel/discussions/9).
- For a question, open a Discussion in the **Q&A** category.
- For a new idea, open a Discussion in the **Ideas** category.

A useful report names the AI tool and model, the KEEL version, and what you expected to happen.

## How the repository works

`KEEL.md` is the single source of truth. All other KEEL content comes from it.

- The maintainer generates `skills/` and `.claude-plugin/` from `KEEL.md` with a build script. Do not edit those folders by hand.
- The `AGENTS.md` template in `KEEL.md` has a budget of 1,000 words (rule 8). The build fails above it. To add a line, cut or move another line.
- `HOOKS.md` is the setup text of the optional hooks. The maintainer copies it into 4 skills.
- The skills hold 2 reference docs check scripts, in `skills/keel/checks/`. When you change a check in `KEEL.md`, tell it in the pull request. The maintainer changes the 2 scripts and their tests in the same way.

## Send a change

1. Discuss a large change in a Discussion first. A small fix, such as a typo or a broken link, needs no discussion.
2. Fork the repository and make a branch from `main`.
3. Edit `KEEL.md`. To change the README, edit `README.md`.
4. Commit only the files that you edited. Do not commit generated files. The maintainer runs the build after the merge.
5. Open a pull request. Tell what you changed and why.

## Writing style

KEEL is written for developers and AI tools that read English as a second language. Use the same style in your change:

- Use short sentences, with one idea in each sentence.
- Use the active voice. Write an instruction as a command.
- Use the same word for the same thing every time.
- Write numbers as digits.

## Versions

The maintainer sets the version number and writes the changelog entry in `KEEL.md`. Do not change the version line in a pull request.

## License

KEEL uses the MIT License. When you send a change, you agree to license it under the same terms. See [`LICENSE`](LICENSE).
