#!/usr/bin/env python3
r"""Docs check for KEEL 3.0.0

The reference docs check in Python. It reads the docs of a project and reports
form problems. It changes no doc. It needs only Python 3.8 or newer, with no
package. The same checks are in check-docs.mjs (Node.js), and the 2 scripts
give the same result for each fixture of the KEEL repository (checks/fixtures/).

Usage:
    python3 check-docs.py [--root FOLDER] [--today YYYY-MM-DD]

Inputs:
    --root   the project root. Default: the nearest folder that has AGENTS.md,
             from the folder of this script upward; else the current folder.
    --today  the date that checks 8 and 11 and the status report use.
             Default: the date of the machine.
Outputs: test-results/docs.md and test-results/status.md in the project
    root, the text of docs.md on the screen, and exit code 0 (no check fails)
    or 1 (a check fails).

The rules for every check:
- A check passes, passes with warnings, or fails.
- The results file starts with the first line of this comment, the date, the
  result (PASS or FAIL), and the counts. Then it has 1 line for each check, in
  the form "- Check N (title): pass", "pass with warnings", or "fail". Then it
  has 1 line for each finding, in the form
  "- warning (check N): file:line: text" or "- failure (check N): ...".
  A finding about a whole file gives line 1.
- "The docs" are README.md and every Markdown file in docs/. Checks 4, 6, and
  7 do not read docs/archive/.
- On the Not used line and the Kept as is line of AGENTS.md, the items come
  after the colon, with commas between them. A note in parentheses is not part
  of a name, and "(none)" means no items.
- A PROPOSED block is a group of lines that start with ">", in SPEC.md or
  DESIGN.md. Its first line starts with "> PROPOSED".
- Version control is Git or SVN. The project has Git when its root folder has
  .git and the git command answers. Else it has SVN when its root folder has
  .svn and the svn command answers. A project with both uses Git. With SVN,
  the script reads only the local copy and never contacts the server, so a
  date or a revision is as of the last "svn update".
- The results file has a Revision line below the date: the commit or the SVN
  revision, and if files in the project have uncommitted changes (the
  test-results folder does not count). Without version control, the line has
  the time of the run.
- A file that does not exist gives no finding, with 2 exceptions: without
  AGENTS.md check 1 fails, and without SPEC.md or RELEASE-CHECKLIST.md check 3
  fails.

The 12 checks:
1. AGENTS.md is within its caps (a warning above 120 lines or 1,200 words, a
   failure above 140 lines or 1,500 words) and has the version stamp
   "Aligned to KEEL X.Y.Z". The stamp version is the version in the first line
   of this comment. If they differ, the script reports only that failure, and
   the other checks do not run.
2. docs/HANDOFF.md and each docs/handoff/*.md is within its cap (a warning
   above 40 lines, a failure above 50). A bullet is a line that starts with
   "- " below a "##" heading. Each bullet starts with a date "(YYYY-MM-DD)";
   a bullet with no date is a failure. No bullet is carried forward: the check
   compares each bullet, without its date, with the earlier versions of the
   file. A bullet that was also in the previous version is a warning. A bullet
   that was also in the 2 previous versions is a failure. A Waiting bullet
   with the word PROPOSED is not counted. A change is a new version only when
   the bullets differ. A change that keeps the Last updated line is
   an edit in the same session, not a new version. In a file without that line,
   only a change that only adds bullets is not a new version. With Git, and the file in the last
   commit, the earlier versions come from the last 30 commits of the file.
   Without it, also with SVN (its history needs the server), the check keeps a
   snapshot: test-results/handoff-previous.md, or
   test-results/handoff-previous-<name>.md for docs/handoff/<name>.md.
3. Every AC-n in docs/SPEC.md outside PROPOSED blocks has a row in the
   Requirement checks table of docs/RELEASE-CHECKLIST.md, and every row has
   such an AC. A row is a table row whose first cell is an AC-n ID.
4. Every link target in the docs, every path in the area map of
   docs/ARCHITECTURE.md, and every command exists. A URL and an anchor are
   not checked. A link in a code span or a code block is not a link, and a
   footnote is not a link target. A target can be in angle brackets, and %20
   in a target is a space. A path is a word that has a "/" and ends with "/"
   or with a
   file extension. A pattern (a word with <, >, *, {, or ...) is not a path.
   A path that starts with "/", "~", or a drive letter is not checked. The
   check looks for a path from the project root, then from the folder of the
   doc. Not failures: a file or folder of the standard that the project has
   not made yet, a path in test-results/, and an item on the Not used line.
   A command is the first code span in a cell of the Command column of the
   area map, or a line of a code block in the Commands section. A line that
   starts with "#" is a comment, and a line after a line that ends with "\"
   is the rest of that command. If a command names a path, that path exists.
   If it names none, its first word is a program on the PATH, a file in the
   project, or a command of the shell (cd, export, source, ., set, echo,
   exit, test). A word NAME=value before the program is a setting. The check
   does not run a command.
5. Every file in docs/ is a file of the standard, is inside docs/decisions/,
   docs/images/, docs/plans/, docs/handoff/, or docs/archive/, or is on the
   Kept as is line. Every doc file (.md, .txt, .rst, .adoc, .docx, .pdf) in
   the project root is a file of the standard, KEEL.md or an UPGRADING file,
   a common repository file (LICENSE, CONTRIBUTING, SECURITY,
   CODE_OF_CONDUCT), or on the Kept as is line. Tool files are not doc files:
   requirements*.txt, constraints*.txt, robots.txt, llms.txt, CMakeLists.txt.
   A file whose name starts with a dot is not checked. The script does not
   follow a link to a file or a folder (a symbolic link) in docs/.
6. The first line of every doc is a header line "> Name: text". Not checked:
   decision notes, the files on the Kept as is line, and a presentation
   README (a README.md whose first line with text starts with an HTML tag or
   with an image).
7. No file at the top level of docs/ has the name of a file of the standard
   plus a suffix: the name without its extension, then "-", "_", a space, or
   "(", then more text (SPEC-v2.md, PLAN_old.md).
8. Each PROPOSED block older than 14 days is a warning. A PROPOSED block with
   no date, or with a date that does not exist, is a warning. Accepted text
   that changed with no PROPOSED block before it is a warning: with version
   control, the text of SPEC.md or DESIGN.md outside PROPOSED blocks differs
   from the last commit, and each PROPOSED block of the last commit is still
   in the file. The check gives 1 warning for the file, at the first changed
   line. The Verified line, blank lines, and spaces at the ends of a line do
   not count. A file that is not in the last commit gives no warning. Without
   version control or without a commit, this part does not run.
9. No assignment-shaped secret in the docs, in docs/archive/, or in AGENTS.md,
   CLAUDE.md, and .github/copilot-instructions.md: the word password, secret,
   api_key, or token (also as part of a longer name), then "=" or ":", then a
   value of 8 or more characters with no space, on the same line; or a
   private key header. Spaces, quotes, backticks, and bold marks around the
   "=" or ":" are allowed. A placeholder is not a value: a value that starts
   with "<", "(", "{", or "${", or with REPLACE_WITH_, CHANGE_ME, or YOUR_ in
   upper or lower case. The check skips a line that is on the
   "Checked, not secrets" line of docs/ARCHITECTURE.md. An item there is
   "path#id". The id is in the failure text: the first 8 characters of the
   SHA-256 of the line without the spaces at its ends. So a skip stops when
   the line changes.
10. Each AC has a test, and the area map covers the code (warnings). The
   test files are the files that the Tests column of the area map names: a
   file, or every file in a folder, but not a file above 1,000,000 bytes, a
   name below that path that starts with a dot, or a link. A test names an
   AC when its text or its path has the ID: "AC-" and digits, in upper case,
   with no letter or digit before it and no digit after it. "AC-3 to AC-5"
   names AC-3, AC-4, and AC-5. Warnings: an AC in SPEC.md outside PROPOSED
   blocks that no test names, unless the Method cell of its row in the
   Requirement checks table has the word "manual" and not "automated" or
   "both" (this part needs an area map);
   a test that names an AC that is not in SPEC.md, also not in a PROPOSED
   block (1 warning for each ID in a file); a code folder that no row of the
   area map names. A row names a path when the path exists and is a word in
   its Code, Entry points, or Tests column: a path as in check 4, or the name
   of a file. A path that starts with ".." is not read. A folder is covered
   when a row
   names it or a folder above it. When a row names only a path inside a
   folder, the check looks at the other folders inside it, to a depth of 3.
   Not code folders: docs, test-results, node_modules, vendor, dist, build,
   target, venv, __pycache__, a name that starts with a dot, and a folder
   that version control excludes: each folder that Git or SVN ignores, and
   each folder that a line of .gitignore with no pattern character names. The
   warning gives the line of the header row of the area map.
11. The docs are fresh (warnings). SPEC.md or ARCHITECTURE.md has no line
   "Verified: YYYY-MM-DD". With version control, the last commit that changed
   a path in the Code column of an area map row is after the Verified date of
   that area; without version control history, or in a shallow clone, this
   part does not run. With SVN, the last change is the newest date of the
   files and folders in the path, in the time zone of the machine. The Verified date of an area is the date in the
   Verified column of its row, or the Verified date of ARCHITECTURE.md: the
   later of the 2 dates, or the 1 date that exists. The Last updated line of
   a handoff file has a date
   older than 14 days. A work board row has the Status "In progress" and a
   Started date older than 14 days. A work board is a table in docs/PLAN.md
   or docs/plans/*.md with a Status column and a Started column. A date
   after today gives no warning.
12. The record is in order (warnings). A retired name or ID is in a current
   doc. The list is in SPEC.md below the heading "### Retired names and IDs",
   to the next heading: the first code span of each bullet is a retired name
   or ID. An ID in that list, or below the Open questions heading, is a
   reference and not an AC for checks 3 and 10; an ID in a PROPOSED block
   below the Open questions heading is an AC of that block. The current
   docs are README.md, AGENTS.md, each Markdown file at the top level of
   docs/ except CHANGELOG.md and RESEARCH.md, and each handoff file
   (docs/handoff/*.md). The
   check does not read a file on the Kept as is line, the list itself, or a
   PROPOSED block. A name matches in the same upper and lower case, with no
   letter from A to Z, digit, or "_" before it or after it. The check gives
   1 warning for each name in each file, at the first line that has the
   name. docs/PLAN.md has more than 150 lines. A bullet (a line that starts
   with "- ") below the Open questions heading of SPEC.md, outside PROPOSED
   blocks, has no question ID: "Q-" and digits at the start of the bullet,
   with or without bold marks, and no letter, digit, or "_" after the digits.

The status report: at the end of a run with all checks, the script writes
test-results/status.md with 4 parts. Next: the Next bullets of each handoff
file. Waiting for the developer: the Waiting bullets with their age, each
PROPOSED block with its age, each Blocked work board row, the area map rows
with the Confidence Inferred or Low, and the number of bullets below the
Open questions heading of SPEC.md, with their question IDs. Stale: the
warnings of checks 8 and 11,
the carried bullets of check 2 (warnings and failures), and each part that
did not run. Release readiness: the number of rows in the Requirement checks
table whose Result cell starts with "Pass", starts with "Fail", or is not
run, and the result of this docs check. A run that stops at check 1 writes
a status.md that says only that there is no report.
"""

from __future__ import annotations

import datetime
import hashlib
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Dict, List, Optional, Set, Tuple

HEADER_LINE = __doc__.strip().splitlines()[0]  # "Docs check for KEEL X.Y.Z"

# The file names of the standard (KEEL.md, The documentation files).
STANDARD_DOCS = [
    "SPEC.md", "ARCHITECTURE.md", "PLAN.md", "RELEASE-CHECKLIST.md", "HANDOFF.md",
    "CHANGELOG.md", "DESIGN.md", "DESIGN-GUIDE.html", "USER-GUIDE.md", "RUNBOOK.md",
    "MOCKUP.md", "RESEARCH.md",
]
STANDARD_FOLDERS = ["decisions", "images", "plans", "handoff", "archive"]
STANDARD_ROOT = ["README.md", "AGENTS.md", "CLAUDE.md", "KEEL.md", "AI-PROJECT-DOCS-STANDARD.md"]
COMMON_ROOT_STEMS = ["LICENSE", "CONTRIBUTING", "SECURITY", "CODE_OF_CONDUCT"]
DOC_EXTENSIONS = [".md", ".txt", ".rst", ".adoc", ".docx", ".pdf"]
TOOL_TXT = re.compile(r"^(requirements.*|constraints.*|robots|llms|CMakeLists)\.txt$")
# Paths of the standard that a project may not have made yet (check 4).
NOT_MADE_YET = (
    ["docs/" + name for name in STANDARD_DOCS]
    + ["docs/" + folder for folder in STANDARD_FOLDERS]
    + ["AGENTS.md", "CLAUDE.md", "README.md", ".github/copilot-instructions.md"]
)
MAX_COMMITS = 30  # check 2 reads at most this number of commits of a handoff file

TITLES = {
    1: "AGENTS.md caps and version stamp",
    2: "Handoff cap, dates, and carried bullets",
    3: "AC coverage in the release checklist",
    4: "Links, area map paths, and commands",
    5: "Files outside the standard",
    6: "Header lines",
    7: "Second versions of a doc",
    8: "PROPOSED blocks and accepted text",
    9: "Secrets",
    10: "ACs and tests, and code outside the area map",
    11: "Freshness",
    12: "Retired names, the PLAN.md cap, and question IDs",
}
STALE_DAYS = 14  # checks 8 and 11 warn above this age
PLAN_CAP = 150  # check 12 warns when docs/PLAN.md has more lines
RETIRED_HEADING = "### Retired names and IDs"
# Folders that are not code of the project (check 10).
NOT_CODE_FOLDERS = ["docs", "test-results", "node_modules", "vendor", "dist", "build", "target", "venv", "__pycache__"]
MAX_TEST_FILE_BYTES = 1000000  # check 10 does not read a larger file

Finding = Tuple[int, str, str, int, str]  # (check, level, file, line, text)


class Project:
    """The project that the script checks, and the findings.

    Inputs: the root folder and the date of today.
    Outputs: the list `findings`, which write_results() prints.
    """

    def __init__(self, root: Path, today: datetime.date) -> None:
        """Keep the root folder, the docs folder, and the date, and start with no findings."""
        self.root = root
        self.docs = root / "docs"
        self.today = today
        self.findings: List[Finding] = []
        self.not_run: List[str] = []  # parts of a check that did not run, for the status report
        # "git", "svn", or "" (none), and why a check that needs a history cannot run ("": it can run).
        self.version_control, self.no_history = find_version_control(self)

    def add(self, check: int, level: str, file: str, line: int, text: str) -> None:
        """Record 1 finding. level is "warning" or "failure"."""
        self.findings.append((check, level, file, line, text))

    def status(self, check: int) -> str:
        """Return "fail", "pass with warnings", or "pass" for 1 check."""
        levels = {f[1] for f in self.findings if f[0] == check}
        if "failure" in levels:
            return "fail"
        return "pass with warnings" if "warning" in levels else "pass"

    def rel(self, path: Path) -> str:
        """Return a path from the project root, with forward slashes."""
        return path.relative_to(self.root).as_posix()


# --------------------------------------------------------------------------
# Helpers
# --------------------------------------------------------------------------

def split_lines(text: str) -> List[str]:
    """Return the lines of a text. Only a line feed ends a line, so that the
    Python script and the Node.js script count the same lines."""
    if text.startswith("\ufeff"):
        text = text[1:]  # a byte order mark is not part of the first line
    lines = text.replace("\r\n", "\n").split("\n")
    if lines and lines[-1] == "":
        lines.pop()
    return lines


def read(path: Path) -> List[str]:
    """Return the lines of a text file, or an empty list when it does not exist."""
    if not path.is_file():
        return []
    # Read bytes, so that Python does not change a lone carriage return to a line feed.
    return split_lines(path.read_bytes().decode("utf-8", errors="replace"))


def write(path: Path, lines: List[str]) -> None:
    """Write lines to a text file, with a line feed after each line, also on Windows."""
    path.parent.mkdir(parents=True, exist_ok=True)
    # errors="replace": a file name that is not valid UTF-8 must not stop the script.
    with open(path, "w", encoding="utf-8", errors="replace", newline="\n") as file:
        file.write("\n".join(lines) + "\n")


def trim(text: str) -> str:
    """Remove the spaces and tabs at the 2 ends of a text. The Node.js script removes the same characters."""
    return text.strip(" \t\r\f\v")


def count_words(lines: List[str]) -> int:
    """Return the number of words: the groups of characters between spaces."""
    return len([w for w in re.split(r"[ \t\n\r\f\v]+", "\n".join(lines)) if w])


def list_items(lines: List[str], label: str) -> List[str]:
    """Return the items of a list line, such as the Kept as is line of AGENTS.md.

    Inputs: the lines of the file, and the text that the line starts with.
    Outputs: the items after the colon, with commas between them. A note in
    parentheses is not part of a name, and "(none)" gives no items.
    """
    for line in lines:
        text = re.sub(r"^[-*] ", "", trim(line))
        if not text.startswith(label):
            continue
        # Remove the notes first, so that a colon or a comma in a note does not split the line.
        previous = None
        while previous != text:
            previous = text
            text = re.sub(r"\([^()]*\)", "", text)
        if ":" not in text:
            return []
        after = text.split(":", 1)[1]
        return [trim(item).strip("`") for item in after.split(",") if trim(item).strip("`")]
    return []


def the_docs(project: Project, include_archive: bool) -> List[Path]:
    """Return README.md and every Markdown file in docs/, sorted by path."""
    files = []
    if project.docs.is_dir():
        for path in project.docs.rglob("*.md"):
            if path.is_symlink() or not path.is_file():
                continue
            if not include_archive and project.rel(path).startswith("docs/archive/"):
                continue
            files.append(path)
    files.sort(key=project.rel)
    readme = project.root / "README.md"
    return ([readme] if readme.is_file() else []) + files


def proposed_block_lines(lines: List[str]) -> Set[int]:
    """Return the indexes of the lines that are inside a PROPOSED block."""
    inside: Set[int] = set()
    in_block = False
    for i, line in enumerate(lines):
        if line.startswith("> PROPOSED"):
            in_block = True
        elif not line.startswith(">"):
            in_block = False
        if in_block:
            inside.add(i)
    return inside


def retired_list_lines(lines: List[str]) -> Set[int]:
    """Return the indexes of the lines of the Retired names and IDs list of SPEC.md: its heading, to the next heading."""
    inside: Set[int] = set()
    in_list = False
    for i, line in enumerate(lines):
        if line.startswith("#"):
            in_list = line.startswith(RETIRED_HEADING)
        if in_list:
            inside.add(i)
    return inside


def reference_lines(lines: List[str]) -> Set[int]:
    """Return the indexes of the SPEC.md lines where an AC ID is a reference, not an AC.

    These are the Retired names and IDs list and the lines below the Open
    questions heading that are not in a PROPOSED block.
    """
    inside = retired_list_lines(lines)
    proposed = proposed_block_lines(lines)
    in_questions = False
    for i, line in enumerate(lines):
        if line.startswith("## "):
            in_questions = line.startswith("## Open questions")
        # A PROPOSED block below the heading can add an AC: its lines are not references.
        if in_questions and i not in proposed:
            inside.add(i)
    return inside


def normalize(path: str) -> str:
    """Return a path without "./" and "x/../" parts, and without an end slash."""
    parts: List[str] = []
    for part in path.split("/"):
        if part in ("", "."):
            continue
        if part == ".." and parts and parts[-1] != "..":
            parts.pop()
        else:
            parts.append(part)
    return "/".join(parts)


def is_pattern(word: str) -> bool:
    """Return True when a word is a pattern, such as src/<name>/ or tests/*.js."""
    return re.search(r"[<>*{]|\.\.\.", word) is not None


def is_outside(word: str) -> bool:
    """Return True when a path is outside the project: /x, ~/x, or C:\\x."""
    return re.match(r"^(/|~|[A-Za-z]:)", word) is not None


def is_path_word(word: str) -> bool:
    """Return True when a word is a path: it has a "/" and ends with "/" or a file extension.

    A file extension is a dot, then 1 to 5 letters or digits with at least 1 letter.
    """
    if "/" not in word:
        return False
    return word.endswith("/") or re.search(r"\.(?=[A-Za-z0-9]*[A-Za-z])[A-Za-z0-9]{1,5}$", word) is not None


def clean_word(raw: str) -> str:
    """Return a word without its quotes, backticks, brackets, bold and italic marks, and end punctuation."""
    word = raw.strip("\"'`[]()*,;:!?")
    # Keep a dot at the start (.github/), and remove a dot at the end of a sentence.
    return word.rstrip(".")


def path_missing(project: Project, word: str, doc: Path, not_used: List[str]) -> bool:
    """Return True when a path does not exist and must exist.

    The check looks from the project root, then from the folder of the doc.
    A path of the standard that is not made yet, a path in test-results/, and
    an item on the Not used line are not missing.
    """
    doc_folder = project.rel(doc.parent) if doc.parent != project.root else ""
    candidates = [normalize(word), normalize(doc_folder + "/" + word)]
    for candidate in candidates:
        try:
            if candidate == "" or (project.root / candidate).exists():
                return False
        except OSError:
            pass  # for example, a name that is too long: the path does not exist
    for candidate in candidates:
        if candidate in NOT_MADE_YET or candidate in [normalize(item) for item in not_used]:
            return False
        if candidate == "test-results" or candidate.startswith("test-results/"):
            return False
    return True


def program_exists(name: str) -> bool:
    """Return True when a program is on the PATH of the machine."""
    return shutil.which(name) is not None


# --------------------------------------------------------------------------
# Version control
# --------------------------------------------------------------------------

def run_program(project: Project, command: List[str], environment: Optional[Dict[str, str]] = None) -> Optional[str]:
    """Run a program in the project root. Returns its output, or None when it fails.

    environment has the environment variables of the program. None means the variables of this script.
    """
    try:
        done = subprocess.run(command, cwd=str(project.root), env=environment, stdin=subprocess.DEVNULL, capture_output=True)
    except OSError:
        return None
    if done.returncode != 0:
        return None
    return done.stdout.decode("utf-8", errors="replace")


def run_git(project: Project, arguments: List[str]) -> Optional[str]:
    """Run git in the project root. Returns its output, or None when it fails."""
    return run_program(project, ["git"] + arguments)


def run_svn(project: Project, arguments: List[str]) -> Optional[str]:
    """Run svn in the project root. Returns its output, or None when it fails.

    Use only commands that read the local copy: a server can ask for a password, or not answer.
    """
    environment = dict(os.environ)
    if (environment.get("LC_ALL") or environment.get("LC_CTYPE") or environment.get("LANG") or "C") in ("C", "POSIX"):
        # With no language setting, as on many build servers, svn fails on a file name such as "résumé.md".
        environment["LC_ALL"] = "C.UTF-8"
    return run_program(project, ["svn", "--non-interactive"] + arguments, environment)


def svn_path(name: str) -> str:
    """Return a path for the svn command. The "@" at the end lets a file name have an "@"."""
    return name + "@"


def svn_revisions(project: Project) -> List[int]:
    """Return the revision of each file and folder of the SVN working copy, or an empty list."""
    xml = run_svn(project, ["info", "--xml", "--recursive", "."]) or ""
    return [int(number) for number in re.findall(r'<entry\b[^>]*\brevision="([0-9]+)"', xml)]


def find_version_control(project: Project) -> Tuple[str, str]:
    """Return (the version control of the project, why there is no history).

    The first value is "git", "svn", or "" for none. The second value is empty
    when the project has a commit.
    """
    reason = "no version control"
    if (project.root / ".git").exists():
        if run_git(project, ["rev-parse", "--git-dir"]) is not None:
            has_commit = run_git(project, ["rev-parse", "--verify", "--quiet", "HEAD"]) is not None
            return "git", "" if has_commit else "no version control history"
        reason = "the git command does not answer"
    if (project.root / ".svn").exists():
        revisions = svn_revisions(project)
        if revisions:
            # Revision 0 is an SVN repository with no commit.
            return "svn", "" if max(revisions) > 0 else "no version control history"
        reason = "the svn command does not answer"
    return "", reason


def committed_text(project: Project, name: str) -> Optional[str]:
    """Return the text of a file in the last commit, or None when the last commit does not have it."""
    if project.version_control == "git":
        return run_git(project, ["show", f"HEAD:{name}"])
    # A new file ("A" in column 1), or a file that moved, also with its folder ("+" in column 4), is
    # not in the last commit. For a moved file, BASE is the text of the file with the old name.
    # A changelist puts other lines before the line of the file, so look at the start of each line.
    if re.search(r"^(A|...\+)", run_svn(project, ["status", "--depth", "empty", svn_path(name)]) or "", re.M):
        return None
    # BASE is the text that SVN keeps in the local copy.
    return run_svn(project, ["cat", "--revision", "BASE", svn_path(name)])


def last_change(project: Project, paths: List[str]) -> str:
    """Return the date (YYYY-MM-DD) of the last commit that changed a path, or an empty text."""
    if project.version_control == "git":
        return trim((run_git(project, ["log", "-1", "--date=short", "--format=%cd", "--"] + paths) or "").replace("\n", ""))
    dates: List[str] = []
    for name in paths:
        # Read each file: after a commit of 1 file, SVN keeps the old date of its folder until "svn update".
        xml = run_svn(project, ["info", "--xml", "--recursive", svn_path(name)]) or ""
        for text in re.findall(r"<date>([0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2})", xml):
            # SVN gives UTC. The Verified date is a date in the time zone of the developer.
            utc = datetime.datetime.strptime(text, "%Y-%m-%dT%H:%M:%S").replace(tzinfo=datetime.timezone.utc)
            dates.append(utc.astimezone().date().isoformat())
    return max(dates, default="")


def is_ignored(project: Project, name: str) -> bool:
    """Return True when version control ignores a folder."""
    if project.version_control == "git":
        return run_git(project, ["check-ignore", "--quiet", name + "/"]) is not None
    if project.version_control == "svn":
        status = run_svn(project, ["status", "--no-ignore", "--depth", "empty", svn_path(name)])
        return status is not None and status.startswith("I")
    return False


def has_changes(project: Project) -> Optional[bool]:
    """Return True when a file has uncommitted changes, or is new. The test-results folder does not count.

    None means that the command failed, for example because of a file name that it cannot read.
    """
    if project.version_control == "git":
        # Without optional locks, git does not disturb another git command that runs now.
        status = run_git(project, ["--no-optional-locks", "status", "--porcelain"])
        names = [line[3:] for line in split_lines(status or "")]
    else:
        status = run_svn(project, ["status", "--ignore-externals"])
        # Columns 1 and 2 are the change of the content and of the properties. "X" is an external
        # folder, and "--" starts the name of a changelist.
        names = [line[8:] for line in split_lines(status or "") if line[:2].strip() and line[0] != "X" and line[:2] != "--"]
    if status is None:
        return None
    return any(re.match(r"^test-results([/\\]|$)", name) is None for name in names)


def revision_line(project: Project) -> str:
    """Return the Revision line of the results file."""
    if project.no_history:
        return f"Revision: none ({project.no_history}); time of the run: {datetime.datetime.now().strftime('%H:%M')}"
    if project.version_control == "git":
        revision = trim((run_git(project, ["rev-parse", "--short", "HEAD"]) or "").replace("\n", "")) + " (Git)"
    else:
        # A commit changes only the revision of its own files, so 1 local copy can have several revisions.
        numbers = svn_revisions(project)
        first, last = min(numbers), max(numbers)
        revision = f"r{last} (SVN)" if first == last else f"r{first} to r{last} (SVN)"
    changes = {True: "with uncommitted changes", False: "no uncommitted changes", None: "uncommitted changes: unknown"}
    return f"Revision: {revision}, {changes[has_changes(project)]}"


# --------------------------------------------------------------------------
# Check 1
# --------------------------------------------------------------------------

def check_1(project: Project) -> bool:
    """AGENTS.md caps and version stamp. Returns False when the versions differ."""
    path = project.root / "AGENTS.md"
    if not path.is_file():
        project.add(1, "failure", "AGENTS.md", 1, "AGENTS.md does not exist")
        return True
    lines = read(path)
    script_version = HEADER_LINE.split(" ")[-1]
    has_stamp = False
    for i, line in enumerate(lines):
        match = re.search(r"Aligned to KEEL ([0-9]+\.[0-9]+\.[0-9]+)", line)
        if not match:
            continue
        if match.group(1) != script_version:
            # Only this failure: an older list of checks can give wrong findings.
            project.add(1, "failure", "AGENTS.md", i + 1,
                        f"The docs check is from KEEL {script_version}; update it to the version in AGENTS.md")
            return False
        has_stamp = True
        break
    if not has_stamp:
        project.add(1, "failure", "AGENTS.md", 1, "no version stamp 'Aligned to KEEL X.Y.Z'")
    words = count_words(lines)
    if len(lines) > 140 or words > 1500:
        project.add(1, "failure", "AGENTS.md", 1, f"{len(lines)} lines and {words} words; the limit is 140 lines and 1,500 words")
    elif len(lines) > 120 or words > 1200:
        project.add(1, "warning", "AGENTS.md", 1, f"{len(lines)} lines and {words} words; the cap is 120 lines and 1,200 words")
    return True


# --------------------------------------------------------------------------
# Check 2
# --------------------------------------------------------------------------

def handoff_bullets(lines: List[str]) -> List[Tuple[int, str, str]]:
    """Return (line number, heading, text without its date) for each bullet below a ## heading."""
    bullets = []
    heading = None
    for i, line in enumerate(lines):
        if line.startswith("## "):
            heading = trim(line[3:])
        elif heading is not None and line.startswith("- "):
            text = re.sub(r"^\([0-9]{4}-[0-9]{2}-[0-9]{2}\)[ \t]*", "", trim(line[2:]))
            bullets.append((i + 1, heading, text))
    return bullets


def last_updated(lines: List[str]) -> str:
    """Return the Last updated line of a handoff file, or an empty text."""
    for line in lines:
        if line.startswith("Last updated:"):
            return trim(line)
    return ""


def next_state(previous: Optional[dict], lines: List[str]) -> dict:
    """Return the state of a handoff file after 1 more version of its text.

    A state is {"updated": the Last updated line, "bullets": {text: carry count}}.
    Inputs: the state before (None at the start), and the lines of the file.
    """
    texts: List[str] = []
    for _, _, text in handoff_bullets(lines):
        if text not in texts:
            texts.append(text)
    updated = last_updated(lines)
    if previous is None:
        return {"updated": updated, "bullets": {text: 0 for text in texts}}
    old = previous["bullets"]
    if set(texts) == set(old):
        # Only other lines changed, or this is a second run: not a new version. Keep the old Last updated
        # line, so that a new line with the old bullets does not hide the carry when a bullet changes next.
        return {"updated": previous["updated"], "bullets": {text: old[text] for text in texts}}
    only_adds = all(text in texts for text in old)
    if updated == previous["updated"] and (updated or only_adds):
        # An edit in the same session (or an upgrade that adds Waiting bullets) belongs to the version that is there.
        return {"updated": updated, "bullets": {text: old.get(text, 0) for text in texts}}
    return {"updated": updated, "bullets": {text: (old[text] + 1 if text in old else 0) for text in texts}}


def snapshot_path(project: Project, handoff: Path) -> Path:
    """Return the snapshot file of a handoff file."""
    if handoff.parent.name == "handoff":
        return project.root / "test-results" / f"handoff-previous-{handoff.stem}.md"
    return project.root / "test-results" / "handoff-previous.md"


def read_snapshot(path: Path) -> Optional[dict]:
    """Return the state in a snapshot file, or None when the file does not exist."""
    if not path.is_file():
        return None
    state = {"updated": "", "bullets": {}}
    for line in read(path):
        if line.startswith("@ "):
            state["updated"] = line[2:]
        match = re.match(r"^- ([0-9]+) \| (.*)$", line, re.DOTALL)
        if match:
            state["bullets"][match.group(2)] = int(match.group(1))
    return state


def write_snapshot(project: Project, path: Path, handoff: Path, state: dict) -> None:
    """Write the state of a handoff file to its snapshot file."""
    out = [
        f"> Docs check: snapshot of {project.rel(handoff)}. The docs check writes this file. Do not edit it.",
        "",
        "@ " + state["updated"],
    ]
    for text, carry in state["bullets"].items():
        out.append(f"- {carry} | {text}")
    write(path, out)


def history_state(project: Project, handoff: Path) -> Optional[dict]:
    """Return the state of a handoff file from its git history, or None when it has no history.

    SVN gives None: its history is on the server.
    """
    if project.version_control != "git":
        return None
    name = project.rel(handoff)
    # A file that version control excludes now can have old commits. Then the snapshot is the record.
    if run_git(project, ["cat-file", "-e", f"HEAD:{name}"]) is None:
        return None
    log = run_git(project, ["log", f"--max-count={MAX_COMMITS}", "--format=%H", "--", name])
    if not log or not log.split():
        return None
    state = None
    for commit in reversed(log.split()):  # the oldest commit first
        text = run_git(project, ["show", f"{commit}:{name}"])
        if text is not None:  # None: this commit deleted the file
            state = next_state(state, split_lines(text))
    return state


def check_2(project: Project) -> None:
    """Handoff files: cap, dated bullets, and carried bullets."""
    files = [project.docs / "HANDOFF.md"]
    if (project.docs / "handoff").is_dir():
        files += sorted((p for p in (project.docs / "handoff").glob("*.md") if p.is_file()), key=project.rel)
    for path in files:
        lines = read(path)
        if not lines:
            continue
        name = project.rel(path)
        if len(lines) > 50:
            project.add(2, "failure", name, 1, f"{len(lines)} lines; the limit is 50")
        elif len(lines) > 40:
            project.add(2, "warning", name, 1, f"{len(lines)} lines; the cap is 40")
        bullets = handoff_bullets(lines)
        for number, _, _ in bullets:
            if not re.match(r"^- \([0-9]{4}-[0-9]{2}-[0-9]{2}\)", lines[number - 1]):
                project.add(2, "failure", name, number, "bullet with no date")
        before = history_state(project, path)
        if before is not None:
            state = next_state(before, lines)
        else:
            snapshot = snapshot_path(project, path)
            before = read_snapshot(snapshot)
            state = next_state(before, lines)
            if state != before:
                write_snapshot(project, snapshot, path, state)
        reported: Set[str] = set()
        for number, heading, text in bullets:
            if text in reported or (heading == "Waiting" and "PROPOSED" in text):
                continue
            reported.add(text)
            carry = state["bullets"].get(text, 0)
            if carry == 1:
                project.add(2, "warning", name, number, "bullet carried forward 1 time; move it or delete it")
            elif carry >= 2:
                project.add(2, "failure", name, number, "bullet carried forward 2 times; move it or delete it")


# --------------------------------------------------------------------------
# Check 3
# --------------------------------------------------------------------------

def check_3(project: Project) -> None:
    """Each AC in SPEC.md has a row in RELEASE-CHECKLIST.md, and each row has an AC."""
    spec, checklist = project.docs / "SPEC.md", project.docs / "RELEASE-CHECKLIST.md"
    for path in (spec, checklist):
        if not path.is_file():
            project.add(3, "failure", project.rel(path), 1, "the file does not exist")
    if not spec.is_file() or not checklist.is_file():
        return
    spec_lines = read(spec)
    skip = proposed_block_lines(spec_lines) | reference_lines(spec_lines)
    spec_acs: Dict[str, int] = {}
    for i, line in enumerate(spec_lines):
        if i in skip:
            continue
        for ac in re.findall(r"\bAC-[0-9]+\b", line, re.ASCII):
            spec_acs.setdefault(ac, i + 1)
    rows: Dict[str, int] = {}
    for i, line in enumerate(read(checklist)):
        match = re.match(r"^\|[ \t]*(AC-[0-9]+)[ \t]*\|", line)
        if match:
            rows.setdefault(match.group(1), i + 1)
    for ac, number in spec_acs.items():
        if ac not in rows:
            project.add(3, "failure", "docs/SPEC.md", number, f"{ac} has no row in RELEASE-CHECKLIST.md")
    for ac, number in rows.items():
        if ac not in spec_acs:
            project.add(3, "failure", "docs/RELEASE-CHECKLIST.md", number, f"{ac} is not in SPEC.md")


# --------------------------------------------------------------------------
# Check 4
# --------------------------------------------------------------------------

def area_map_rows(lines: List[str]) -> List[Tuple[int, List[str], List[str]]]:
    """Return (line number, header cells, row cells) for each row of the area map table."""
    rows = []
    header: List[str] = []
    in_map = False
    for i, line in enumerate(lines):
        if line.startswith("#") and "Area map" in line:
            in_map = True
            continue
        if in_map and line.startswith("#"):
            break
        if in_map and line.startswith("|"):
            inner = trim(line)
            inner = inner[1:-1] if inner.endswith("|") else inner[1:]
            cells = [trim(cell) for cell in inner.split("|")]
            if not header:
                header = cells
            elif re.search(r"[^-: ]", "".join(cells)):  # not the line of dashes below the header
                rows.append((i + 1, header, cells))
    return rows


# Commands of the shell itself. They are not programs on the PATH.
SHELL_COMMANDS = ["cd", "export", "source", ".", "set", "echo", "exit", "test"]


def without_code_spans(line: str) -> str:
    """Return a line without its code spans, because a link in code is not a link."""
    return re.sub(r"`[^`]*`", "``", line)


def link_targets(line: str) -> List[str]:
    """Return the targets of the Markdown links and images of a line."""
    line = without_code_spans(line)
    targets = re.findall(r"\[[^\]]*\]\(<([^>]*)>(?:[ \t]+\"[^\"]*\")?\)", line)  # [text](<target>)
    targets += re.findall(r"\[[^\]]*\]\(([^)<>\s]+)(?:[ \t]+\"[^\"]*\")?\)", line)  # [text](target) and ![text](target)
    targets += re.findall(r"^ {0,3}\[[^\]^][^\]]*\]:[ \t]*(\S+)", line)  # [name]: target, but not the footnote [^1]: text
    return [target.replace("%20", " ") for target in targets]


def check_command(project: Project, command: str, name: str, number: int, doc: Path, not_used: List[str]) -> None:
    """A command names paths that exist, or its first word is a program on the PATH or a file in the project."""
    words = [word.strip("\"'") for word in command.split(" ") if word.strip("\"'")]
    # A word such as NODE_ENV=test before the program is a setting, not the program.
    while words and re.match(r"^[A-Za-z_][A-Za-z0-9_]*=", words[0]):
        words.pop(0)
    if not words:
        return
    paths = [w for w in words
             if is_path_word(w) and not w.startswith("-") and "://" not in w and not is_pattern(w) and not is_outside(w)]
    if paths:
        for word in paths:
            if path_missing(project, word, doc, not_used):
                project.add(4, "failure", name, number, f"the command names a path that does not exist: {word}")
    elif words[0] not in SHELL_COMMANDS and not program_exists(words[0]) and not (project.root / normalize(words[0])).exists():
        project.add(4, "failure", name, number, f"the program of the command does not exist: {words[0]}")


def check_4(project: Project) -> None:
    """Link targets, area map paths, and commands exist."""
    not_used = list_items(read(project.root / "AGENTS.md"), "Not used")
    for doc in the_docs(project, include_archive=False):
        name = project.rel(doc)
        in_code = False
        for i, line in enumerate(read(doc)):
            if line.lstrip(" ").startswith("```"):
                in_code = not in_code
                continue
            if in_code:
                continue  # a link in a code block is not a link
            for target in link_targets(line):
                if re.match(r"^[A-Za-z][A-Za-z0-9+.-]*:", target) or target.startswith("#"):
                    continue  # a URL or an anchor
                target = target.split("#", 1)[0]
                if target and not is_outside(target) and path_missing(project, target, doc, not_used):
                    project.add(4, "failure", name, i + 1, f"link target does not exist: {target}")
    arch = project.docs / "ARCHITECTURE.md"
    lines = read(arch)
    for number, header, cells in area_map_rows(lines):
        for column, cell in zip(header, cells):
            if column.startswith("Command"):
                match = re.search(r"`([^`]+)`", cell)
                if match:
                    check_command(project, match.group(1), "docs/ARCHITECTURE.md", number, arch, not_used)
                continue
            for raw in cell.split(" "):
                word = clean_word(raw)
                if "](" in raw or not is_path_word(word) or is_pattern(word) or is_outside(word) or "://" in word:
                    continue
                if path_missing(project, word, arch, not_used):
                    project.add(4, "failure", "docs/ARCHITECTURE.md", number, f"area map path does not exist: {word}")
    # The commands in the code blocks of the Commands section.
    in_commands = in_code = continued = False
    for i, line in enumerate(lines):
        if line.startswith("## "):
            in_commands = trim(line) == "## Commands"
            in_code = False
        elif in_commands and line.startswith("```"):
            in_code = not in_code
            continued = False
        elif in_commands and in_code:
            text = trim(line)
            # A line after a line that ends with "\" is the rest of that command.
            if text and not text.startswith("#") and not continued:
                check_command(project, text.rstrip("\\"), "docs/ARCHITECTURE.md", i + 1, arch, not_used)
            continued = text.endswith("\\")


# --------------------------------------------------------------------------
# Checks 5 to 9
# --------------------------------------------------------------------------

def check_5(project: Project) -> None:
    """Each file in docs/ and each doc file in the root is a file of the standard or is kept as is."""
    kept = [normalize(item) for item in list_items(read(project.root / "AGENTS.md"), "Kept as is")]
    if project.docs.is_dir():
        for path in sorted((p for p in project.docs.rglob("*") if p.is_file() and not p.is_symlink()), key=project.rel):
            name = project.rel(path)
            parts = name.split("/")[1:]  # the parts below docs/
            if any(part.startswith(".") for part in parts):
                continue
            if len(parts) > 1 and parts[0] in STANDARD_FOLDERS:
                continue
            if len(parts) == 1 and parts[0] in STANDARD_DOCS:
                continue
            if name in kept:
                continue
            project.add(5, "failure", name, 1, "not a file of the standard and not on the Kept as is line (a candidate to absorb)")
    for path in sorted((p for p in project.root.iterdir() if p.is_file()), key=project.rel):
        name = path.name
        dot = name.rfind(".")
        stem, extension = (name[:dot], name[dot:].lower()) if dot > 0 else (name, "")
        if name.startswith(".") or extension not in DOC_EXTENSIONS or TOOL_TXT.match(name):
            continue
        if name in STANDARD_ROOT or name.startswith("UPGRADING") or stem.upper() in COMMON_ROOT_STEMS:
            continue
        if name in kept:
            continue
        project.add(5, "failure", name, 1, "doc file in the root that is not a file of the standard and not on the Kept as is line")


def is_presentation_readme(lines: List[str]) -> bool:
    """Return True when the first line with text starts with an HTML tag or with an image."""
    for line in lines:
        text = trim(line)
        if text:
            return re.match(r"^(<[A-Za-z!]|!\[|\[!\[)", text) is not None
    return False


def check_6(project: Project) -> None:
    """The first line of every doc is a header line."""
    kept = [normalize(item) for item in list_items(read(project.root / "AGENTS.md"), "Kept as is")]
    for doc in the_docs(project, include_archive=False):
        name = project.rel(doc)
        if name in kept or name.startswith("docs/decisions/"):
            continue
        lines = read(doc)
        if lines and re.match(r"^> [^:]+: \S", lines[0]):
            continue
        if name == "README.md" and is_presentation_readme(lines):
            continue
        project.add(6, "failure", name, 1, "the first line is not a header line of the form '> Name: text'")


def check_7(project: Project) -> None:
    """No copy of a doc of the standard with a suffix at the top level of docs/."""
    if not project.docs.is_dir():
        return
    for path in sorted((p for p in project.docs.iterdir() if p.is_file()), key=project.rel):
        if path.name in STANDARD_DOCS:
            continue
        lower = path.name.lower()
        for original in STANDARD_DOCS:
            stem = original[:original.rfind(".")].lower()
            if lower.startswith(stem) and lower[len(stem):len(stem) + 1] in ("-", "_", " ", "("):
                project.add(7, "failure", project.rel(path), 1, f"a second version of {original}; keep 1 file")
                break


def accepted_lines(lines: List[str]) -> List[Tuple[int, str]]:
    """Return (line number, text) for each line of accepted text: not in a PROPOSED block, not blank, not the Verified line."""
    proposed = proposed_block_lines(lines)
    return [(i + 1, trim(line)) for i, line in enumerate(lines)
            if i not in proposed and trim(line) and not line.startswith("Verified:")]


def proposed_blocks(lines: List[str]) -> List[str]:
    """Return the text of each PROPOSED block."""
    blocks: List[str] = []
    inside = proposed_block_lines(lines)
    for i, line in enumerate(lines):
        if line.startswith("> PROPOSED"):
            blocks.append(trim(line))
        elif i in inside:
            blocks[-1] += "\n" + trim(line)
    return blocks


def changed_line(before: List[str], now: List[str]) -> Optional[int]:
    """Return the first line where accepted text changed with no PROPOSED block before it, or None.

    Inputs: the lines of the file in the last commit, and its lines now.
    """
    old, new = accepted_lines(before), accepted_lines(now)
    if [text for _, text in old] == [text for _, text in new]:
        return None
    blocks = proposed_blocks(now)
    if any(block not in blocks for block in proposed_blocks(before)):
        return None  # the developer accepted or rejected a block, so the change can come from it
    for index, (number, text) in enumerate(new):
        if index >= len(old) or old[index][1] != text:
            return number
    return max(len(now), 1)  # lines at the end of the file were removed


def check_8(project: Project) -> None:
    """PROPOSED blocks that are old or have no date, and accepted text that changed with no block, are warnings."""
    names = [name for name in ("SPEC.md", "DESIGN.md") if (project.docs / name).is_file()]
    if names and project.no_history:
        project.not_run.append(f"Not run: accepted text that changed with no PROPOSED block ({project.no_history})")
    else:
        for name in names:
            before = committed_text(project, "docs/" + name)
            number = changed_line(split_lines(before), read(project.docs / name)) if before is not None else None
            if number is not None:
                project.add(8, "warning", "docs/" + name, number,
                            "accepted text changed since the last commit, with no PROPOSED block before it")
    for name in ("SPEC.md", "DESIGN.md"):
        for i, line in enumerate(read(project.docs / name)):
            if not line.startswith("> PROPOSED"):
                continue
            match = re.match(r"^> PROPOSED ([0-9]{4})-([0-9]{2})-([0-9]{2})", line)
            if not match:
                project.add(8, "warning", "docs/" + name, i + 1, "PROPOSED block with no date")
                continue
            try:
                if int(match.group(1)) < 1000:
                    raise ValueError("the year is not a year of a project")
                date = datetime.date(int(match.group(1)), int(match.group(2)), int(match.group(3)))
            except ValueError:
                project.add(8, "warning", "docs/" + name, i + 1, "PROPOSED block with a date that does not exist")
                continue
            age = (project.today - date).days
            if age > STALE_DAYS:
                project.add(8, "warning", "docs/" + name, i + 1, f"PROPOSED block is {age} days old")


SECRET = re.compile(
    r"(password|secret|api_key|token)[A-Za-z0-9_]*[ \t\"'`*]*[=:][ \t\"'`*]*([^ \t\"'`*]{8,})",
    re.IGNORECASE | re.ASCII,
)
PRIVATE_KEY = re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")


def is_placeholder(value: str) -> bool:
    """Return True when a value is a placeholder, not a secret."""
    if value.startswith(("<", "(", "{", "${")):
        return True
    return value.upper().startswith(("REPLACE_WITH_", "CHANGE_ME", "YOUR_"))


def skip_id(line: str) -> str:
    """Return the id of a line for the Checked, not secrets list."""
    return hashlib.sha256(trim(line).encode("utf-8", errors="replace")).hexdigest()[:8]


def check_9(project: Project) -> None:
    """No assignment-shaped secret in the docs or the AI rules files."""
    skips = list_items(read(project.docs / "ARCHITECTURE.md"), "Checked, not secrets")
    files = the_docs(project, include_archive=True)
    for name in ("AGENTS.md", "CLAUDE.md", ".github/copilot-instructions.md"):
        if (project.root / name).is_file():
            files.append(project.root / name)
    for doc in files:
        name = project.rel(doc)
        for i, line in enumerate(read(doc)):
            found = None
            if PRIVATE_KEY.search(line):
                found = "private key header"
            else:
                for match in SECRET.finditer(line):
                    if not is_placeholder(match.group(2)):
                        found = f"looks like a secret: {match.group(1)} with a value"
                        break
            if found is None:
                continue
            line_id = skip_id(line)
            if f"{name}#{line_id}" in skips:
                continue
            project.add(9, "failure", name, i + 1, f"{found} (skip id {line_id})")


# --------------------------------------------------------------------------
# Shared readers for checks 10 and 11 and the status report
# --------------------------------------------------------------------------

def day_number(text: str) -> Optional[int]:
    """Return the day number of a date "YYYY-MM-DD", or None when the date does not exist."""
    match = re.match(r"^([0-9]{4})-([0-9]{2})-([0-9]{2})$", text)
    if not match or int(match.group(1)) < 1000:
        return None
    try:
        return datetime.date(int(match.group(1)), int(match.group(2)), int(match.group(3))).toordinal()
    except ValueError:
        return None


def age_in_days(project: Project, text: str) -> Optional[int]:
    """Return the number of days from a date "YYYY-MM-DD" to today, or None when the date does not exist."""
    number = day_number(text)
    if number is None or number > project.today.toordinal():
        return None  # no date, or a date after today
    return project.today.toordinal() - number


def first_date(text: str) -> Optional[str]:
    """Return the first "YYYY-MM-DD" in a text, or None."""
    match = re.search(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", text)
    return match.group(0) if match else None


def table_rows(lines: List[str]) -> List[Tuple[int, List[str], List[str]]]:
    """Return (line number, header cells, row cells) for each row of each Markdown table.

    The first line of a group of lines that start with "|" is the header.
    The line of dashes below it is not a row.
    """
    rows = []
    header: List[str] = []
    for i, line in enumerate(lines):
        if not line.startswith("|"):
            header = []
            continue
        inner = trim(line)
        inner = inner[1:-1] if inner.endswith("|") else inner[1:]
        cells = [trim(cell) for cell in inner.split("|")]
        if not header:
            header = cells
        elif re.search(r"[^-: ]", "".join(cells)):
            rows.append((i + 1, header, cells))
    return rows


def work_board_rows(lines: List[str]) -> List[Tuple[int, List[str], List[str]]]:
    """Return the rows of the work board tables: the tables with a Status column and a Started column."""
    return [row for row in table_rows(lines) if has_column(row[1], "Status") and has_column(row[1], "Started")]


def has_column(header: List[str], start: str) -> bool:
    """Return True when a table has a column whose header starts with the given text."""
    return any(column.startswith(start) for column in header)


def cell_of(header: List[str], cells: List[str], start: str) -> str:
    """Return the cell of the column whose header starts with the given text, or an empty text."""
    for column, cell in zip(header, cells):
        if column.startswith(start):
            return cell
    return ""


def map_paths(project: Project, cell: str) -> List[str]:
    """Return the paths in a cell of the area map that exist in the project, from the project root.

    A word is a path here when it is a path of check 4 (it has a "/" and ends
    with "/" or a file extension), or when it is the name of a file. A plain
    word that is also the name of a folder, such as "build" in a sentence, is
    not a path.
    """
    paths = []
    for raw in cell.split(" "):
        cleaned = clean_word(raw)
        word = normalize(cleaned)
        if "](" in raw or not word or is_pattern(word) or is_outside(word) or "://" in word:
            continue
        if word == ".." or word.startswith("../"):
            continue  # a path outside the project
        try:
            exists = (project.root / word).exists() if is_path_word(cleaned) else (project.root / word).is_file()
        except OSError:
            exists = False
        if exists and word not in paths:
            paths.append(word)
    return paths


def spec_acs(project: Project, with_proposed: bool) -> Dict[str, int]:
    """Return {AC ID: line number} for the ACs in SPEC.md. with_proposed adds the ACs in PROPOSED blocks."""
    lines = read(project.docs / "SPEC.md")
    skip = reference_lines(lines)  # a retired ID, or an ID in an open question, is not an AC
    if not with_proposed:
        skip = skip | proposed_block_lines(lines)
    acs: Dict[str, int] = {}
    for i, line in enumerate(lines):
        if i in skip:
            continue
        for ac in re.findall(r"\bAC-[0-9]+\b", line, re.ASCII):
            acs.setdefault(ac, i + 1)
    return acs


def files_below(project: Project, name: str) -> List[str]:
    """Return the files of a path, from the project root, sorted. A file gives itself.

    A link, and a name below the path that starts with a dot, are not followed.
    """
    start = project.root / name
    if start.is_symlink():
        return []
    if start.is_file():
        return [name]
    files = []
    for path in start.rglob("*"):
        try:
            below = path.relative_to(start).as_posix()
            # The dot rule is for names below the named path. The named path itself can be in .github/.
            if path.is_symlink() or not path.is_file() or any(part.startswith(".") for part in below.split("/")):
                continue
            files.append(project.rel(path))
        except OSError:
            continue  # a file that the script cannot read
    return sorted(files)


# --------------------------------------------------------------------------
# Check 10
# --------------------------------------------------------------------------

def ignored_folders(project: Project) -> List[str]:
    """Return the plain folder names and paths of .gitignore: the lines with no pattern character."""
    names = []
    for line in read(project.root / ".gitignore"):
        text = trim(line)
        if not text or text.startswith("#") or re.search(r"[*?\[\]!]", text):
            continue
        names.append(normalize(text))
    return names


def is_code_folder(project: Project, name: str, ignored: List[str]) -> bool:
    """Return True when a folder, as a path from the project root, can hold code of the project.

    With version control, its command also answers, because it knows the patterns.
    """
    last = name.split("/")[-1]
    if last.startswith(".") or last in NOT_CODE_FOLDERS:
        return False
    if name in ignored or last in ignored:
        return False
    return not is_ignored(project, name)


def named_acs(text: str) -> List[str]:
    """Return the AC IDs that a text names, in order.

    An ID is "AC-" and digits, with no letter or digit before it and no digit
    after it, so test_AC-8.py names AC-8. "AC-3 to AC-5" names AC-3, AC-4, and AC-5.
    """
    acs: List[str] = []
    for match in re.finditer(r"(?<![A-Za-z0-9])AC-([0-9]+)(?: to AC-([0-9]+))?(?![0-9])", text):
        first = int(match.group(1))
        last = int(match.group(2)) if match.group(2) else first
        # A range of more than 100 IDs is a mistake in the text, not a range.
        numbers = range(first, last + 1) if first <= last <= first + 100 else [first, last]
        for number in numbers:
            if f"AC-{number}" not in acs:
                acs.append(f"AC-{number}")
    return acs


def check_10(project: Project) -> None:
    """ACs with no test, tests that name an AC that does not exist, and code folders in no area map row."""
    arch = project.docs / "ARCHITECTURE.md"
    rows = area_map_rows(read(arch))
    accepted = spec_acs(project, with_proposed=False)
    known = spec_acs(project, with_proposed=True)

    # The test files are the files in the Tests column of the area map.
    test_files: List[str] = []
    for _, header, cells in rows:
        for name in map_paths(project, cell_of(header, cells, "Tests")):
            for file in files_below(project, name):
                if file not in test_files:
                    test_files.append(file)
    cited: Set[str] = set()
    for file in sorted(test_files):
        path = project.root / file
        try:
            if path.stat().st_size > MAX_TEST_FILE_BYTES:
                continue
        except OSError:
            continue  # a file that the script cannot read
        reported: Set[str] = set()
        for ac in named_acs(file):
            cited.add(ac)
        for i, line in enumerate(read(path)):
            for ac in named_acs(line):
                cited.add(ac)
                if known and ac not in known and ac not in reported:
                    reported.add(ac)
                    project.add(10, "warning", file, i + 1, f"the test names {ac}, which is not in SPEC.md")

    # An AC whose release check is only manual needs no test.
    manual: Set[str] = set()
    for _, header, cells in table_rows(read(project.docs / "RELEASE-CHECKLIST.md")):
        # Read the Method column. A table with no Method column gives the whole row.
        method = (cell_of(header, cells, "Method") if has_column(header, "Method") else " ".join(cells)).lower()
        if re.match(r"^AC-[0-9]+$", cells[0]) and "manual" in method and "automated" not in method and "both" not in method:
            manual.add(cells[0])
    if rows:
        for ac, number in accepted.items():
            if ac not in cited and ac not in manual:
                project.add(10, "warning", "docs/SPEC.md", number, f"{ac} has no test that names it")

    # Code folders that no row of the area map names.
    named: List[str] = []
    for _, header, cells in rows:
        for start in ("Code", "Entry", "Tests"):
            for name in map_paths(project, cell_of(header, cells, start)):
                if name not in named:
                    named.append(name)
    if not named:
        return
    ignored = ignored_folders(project)

    def visit(folder: Path, depth: int) -> None:
        """Warn for each folder below this one that the area map does not name. Stops below 3 levels."""
        try:
            folders = sorted((p for p in folder.iterdir() if p.is_dir() and not p.is_symlink()), key=project.rel)
        except OSError:
            return  # a folder that the script cannot read
        for path in folders:
            name = project.rel(path)
            if not is_code_folder(project, name, ignored):
                continue
            if any(name == n or name.startswith(n + "/") for n in named):
                continue  # a row names this folder, or a folder above it
            if any(n.startswith(name + "/") for n in named):
                if depth < 3:
                    visit(path, depth + 1)  # a row names a part of this folder: look at the other parts
                continue
            project.add(10, "warning", "docs/ARCHITECTURE.md", rows[0][0] - 2 if rows[0][0] > 2 else 1,
                        f"the folder {name}/ is in no row of the area map")

    visit(project.root, 1)


# --------------------------------------------------------------------------
# Check 11
# --------------------------------------------------------------------------

def verified_date(project: Project, name: str) -> Tuple[Optional[str], int]:
    """Return (the Verified date of a doc or None, the line number of its Verified line or 1)."""
    number = 1
    for i, line in enumerate(read(project.docs / name)):
        if line.startswith("Verified:"):
            match = re.match(r"^Verified:[ \t]*([0-9]{4}-[0-9]{2}-[0-9]{2})", line)
            if match and day_number(match.group(1)) is not None:
                return match.group(1), i + 1
            if number == 1:
                number = i + 1
    return None, number


def plan_files(project: Project) -> List[Path]:
    """Return docs/PLAN.md and each docs/plans/*.md that exists, sorted."""
    files = [project.docs / "PLAN.md"] if (project.docs / "PLAN.md").is_file() else []
    if (project.docs / "plans").is_dir():
        files += sorted((p for p in (project.docs / "plans").glob("*.md") if p.is_file()), key=project.rel)
    return files


def handoff_files(project: Project) -> List[Path]:
    """Return docs/HANDOFF.md and each docs/handoff/*.md that exists, sorted."""
    files = [project.docs / "HANDOFF.md"] if (project.docs / "HANDOFF.md").is_file() else []
    if (project.docs / "handoff").is_dir():
        files += sorted((p for p in (project.docs / "handoff").glob("*.md") if p.is_file()), key=project.rel)
    return files


def row_verified(header: List[str], cells: List[str]) -> Optional[str]:
    """Return the date in the Verified cell of an area map row, or None when the cell has no date that exists."""
    text = first_date(cell_of(header, cells, "Verified"))
    return text if text and day_number(text) is not None else None


def check_11(project: Project) -> None:
    """Verified dates, areas that changed after the Verified date, old handoff files, and old In progress rows."""
    for name in ("SPEC.md", "ARCHITECTURE.md"):
        if (project.docs / name).is_file():
            date, number = verified_date(project, name)
            if date is None:
                project.add(11, "warning", "docs/" + name, number, "the doc has no Verified date: no developer review is recorded")

    # An area whose code changed after the Verified date of ARCHITECTURE.md.
    arch = project.docs / "ARCHITECTURE.md"
    date, _ = verified_date(project, "ARCHITECTURE.md")
    rows = area_map_rows(read(arch))
    has_row_date = any(row_verified(header, cells) is not None for _, header, cells in rows)
    if (date is not None or has_row_date) and rows:
        if project.no_history:
            project.not_run.append(f"Not run: areas that changed after the Verified date ({project.no_history})")
        elif project.version_control == "git" and trim((run_git(project, ["rev-parse", "--is-shallow-repository"]) or "").replace("\n", "")) == "true":
            # A shallow clone has only the last commits, so each path looks changed in the last commit.
            project.not_run.append("Not run: areas that changed after the Verified date (the clone is shallow)")
        else:
            for number, header, cells in rows:
                paths = map_paths(project, cell_of(header, cells, "Code"))
                if not paths:
                    continue
                # The later of the date of the row and the date of the doc: a review of the doc covers each row.
                dates = [d for d in (row_verified(header, cells), date) if d is not None]
                if not dates:
                    continue
                area_date = max(dates)
                changed = last_change(project, paths)
                if day_number(changed) is not None and changed > area_date:
                    area = cell_of(header, cells, "Area") or cells[0]
                    project.add(11, "warning", "docs/ARCHITECTURE.md", number,
                                f"the area {area} changed on {changed}, after the Verified date {area_date}")

    for path in handoff_files(project):
        for i, line in enumerate(read(path)):
            if line.startswith("Last updated:"):
                date_text = first_date(line)
                age = age_in_days(project, date_text) if date_text else None
                if age is not None and age > STALE_DAYS:
                    project.add(11, "warning", project.rel(path), i + 1, f"the handoff file is {age} days old; close the session or delete the file")
                break

    for path in plan_files(project):
        for number, header, cells in work_board_rows(read(path)):
            if cell_of(header, cells, "Status").lower() != "in progress":
                continue
            date_text = first_date(cell_of(header, cells, "Started"))
            age = age_in_days(project, date_text) if date_text else None
            if age is not None and age > STALE_DAYS:
                project.add(11, "warning", project.rel(path), number, f"the work board row is In progress for {age} days")


# --------------------------------------------------------------------------
# Check 12
# --------------------------------------------------------------------------

NAME_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_"


def has_name(line: str, name: str) -> bool:
    """Return True when a line has the name, with no letter, digit, or "_" before it or after it."""
    start = line.find(name)
    while start != -1:
        end = start + len(name)
        before = line[start - 1] if start > 0 else " "
        after = line[end] if end < len(line) else " "
        if before not in NAME_CHARACTERS and after not in NAME_CHARACTERS:
            return True
        start = line.find(name, start + 1)
    return False


def question_bullets(lines: List[str]) -> List[Tuple[int, Optional[str]]]:
    """Return (line number, question ID or None) for each bullet below the Open questions heading of SPEC.md.

    A bullet in a PROPOSED block is not a bullet here. The ID is "Q-" and
    digits at the start of the bullet, with or without bold marks.
    """
    skip = proposed_block_lines(lines)
    bullets: List[Tuple[int, Optional[str]]] = []
    in_questions = False
    for i, line in enumerate(lines):
        if line.startswith("## "):
            in_questions = line.startswith("## Open questions")
        elif in_questions and i not in skip and line.startswith("- "):
            match = re.match(r"^(Q-[0-9]+)(?![A-Za-z0-9_])", line[2:].lstrip("* \t"))
            bullets.append((i + 1, match.group(1) if match else None))
    return bullets


def check_12(project: Project) -> None:
    """Retired names and IDs in the current docs, the cap of PLAN.md, and question IDs."""
    spec_lines = read(project.docs / "SPEC.md")
    in_list = retired_list_lines(spec_lines)
    proposed = proposed_block_lines(spec_lines)
    retired: List[str] = []
    for i in sorted(in_list):
        if i in proposed or not spec_lines[i].startswith("- "):
            continue
        match = re.search(r"`([^`]+)`", spec_lines[i])
        name = trim(match.group(1)) if match else ""
        if name and name not in retired:
            retired.append(name)

    if retired:
        kept = [normalize(item) for item in list_items(read(project.root / "AGENTS.md"), "Kept as is")]
        files = []
        for doc in the_docs(project, include_archive=False):
            name = project.rel(doc)
            top_level = name.startswith("docs/") and "/" not in name[5:]
            if name in ("docs/CHANGELOG.md", "docs/RESEARCH.md") or name in kept:
                continue
            if name == "README.md" or top_level or (name.startswith("docs/handoff/") and "/" not in name[13:]):
                files.append(doc)
        agents = project.root / "AGENTS.md"
        if agents.is_file() and "AGENTS.md" not in kept:
            files.append(agents)
        for doc in files:
            name = project.rel(doc)
            lines = read(doc)
            skip = proposed_block_lines(lines)
            if name == "docs/SPEC.md":
                skip = skip | in_list
            for retired_name in retired:
                for i, line in enumerate(lines):
                    if i not in skip and has_name(line, retired_name):
                        project.add(12, "warning", name, i + 1, f"the retired name or ID {retired_name} is in a current doc")
                        break

    plan = project.docs / "PLAN.md"
    count = len(read(plan))
    if count > PLAN_CAP:
        project.add(12, "warning", "docs/PLAN.md", 1,
                    f"PLAN.md has {count} lines, above the cap of {PLAN_CAP}; move the Done rows of a closed milestone to docs/plans/")

    for number, question in question_bullets(spec_lines):
        if question is None:
            project.add(12, "warning", "docs/SPEC.md", number, "the open question has no question ID (Q-n)")


# --------------------------------------------------------------------------
# Status report
# --------------------------------------------------------------------------

def write_status(project: Project, result: str, warnings: int, failures: int) -> None:
    """Write test-results/status.md: what is next, what waits for the developer, what is stale, and the release state.

    Inputs: the project with the findings of all checks, and the result of the docs check.
    """
    out = [
        "Status report",
        f"Date: {project.today.isoformat()}",
        "The docs check writes this file from the docs. Do not edit it. Run the docs check to update it.",
        "",
        "## Next",
    ]
    next_lines = []
    waiting = []
    for path in handoff_files(project):
        name = project.rel(path)
        lines = read(path)
        for number, heading, _ in handoff_bullets(lines):
            text = trim(lines[number - 1][2:])
            if heading == "Next":
                next_lines.append(f"- {text} [{name}:{number}]")
            elif heading == "Waiting":
                date_text = first_date(text) if text.startswith("(") else None
                age = age_in_days(project, date_text) if date_text else None
                days = f" ({age} days)" if age is not None else ""
                waiting.append(f"- Handoff{days}: {text} [{name}:{number}]")
    out += next_lines or ["- (no Next bullet in a handoff file)"]

    for name in ("SPEC.md", "DESIGN.md"):
        for i, line in enumerate(read(project.docs / name)):
            if line.startswith("> PROPOSED"):
                date_text = first_date(line[:21])
                age = age_in_days(project, date_text) if date_text else None
                days = f"{age} days" if age is not None else "no date"
                waiting.append(f"- PROPOSED block ({days}) [docs/{name}:{i + 1}]")
    for path in plan_files(project):
        for number, header, cells in work_board_rows(read(path)):
            if cell_of(header, cells, "Status").lower() == "blocked":
                waiting.append(f"- Blocked work board row: {cells[0]} [{project.rel(path)}:{number}]")
    unsure = []
    for _, header, cells in area_map_rows(read(project.docs / "ARCHITECTURE.md")):
        if cell_of(header, cells, "Confidence").strip("()") in ("Inferred", "Low"):
            unsure.append(cell_of(header, cells, "Area") or cells[0])
    if unsure:
        waiting.append(f"- Area map: {len(unsure)} rows are Inferred or Low and need a review: {', '.join(unsure)}")
    questions = question_bullets(read(project.docs / "SPEC.md"))
    if questions:
        ids = [question for _, question in questions if question is not None]
        waiting.append(f"- SPEC.md: {len(questions)} open questions or assumptions" + (": " + ", ".join(ids) if ids else ""))
    out += ["", "## Waiting for the developer"] + (waiting or ["- (nothing)"])

    stale = []
    for check, level, file, line, text in sorted(project.findings, key=lambda f: (f[0], f[2], f[3], f[1], f[4])):
        if (level == "warning" and check in (8, 11)) or (check == 2 and "carried" in text):
            stale.append(f"- {file}:{line}: {text}")
    stale += [f"- {text}" for text in project.not_run]
    out += ["", "## Stale"] + (stale or ["- (nothing)"])

    passed = failed = not_run = 0
    for _, header, cells in table_rows(read(project.docs / "RELEASE-CHECKLIST.md")):
        if re.match(r"^AC-[0-9]+$", cells[0]):
            # Read the Result column. A table with no Result column gives the last cell.
            last = (cell_of(header, cells, "Result") if has_column(header, "Result") else cells[-1]).strip("*_ ").lower()
            if last.startswith("pass"):
                passed += 1
            elif last.startswith("fail"):
                failed += 1
            else:
                not_run += 1
    out += [
        "",
        "## Release readiness",
        f"- Acceptance criteria in the release checklist: {passed + failed + not_run}. Passed: {passed}. Failed: {failed}. Not run: {not_run}.",
        f"- Docs check: {result}; {failures} failures, {warnings} warnings.",
    ]
    write(project.root / "test-results" / "status.md", out)


# --------------------------------------------------------------------------
# Results
# --------------------------------------------------------------------------

def write_results(project: Project, only_check_1: bool) -> int:
    """Write test-results/docs.md and return the exit code."""
    checks = [1] if only_check_1 else sorted(TITLES)
    failed = [c for c in checks if project.status(c) == "fail"]
    warnings = len([f for f in project.findings if f[1] == "warning"])
    failures = len([f for f in project.findings if f[1] == "failure"])
    out = [
        HEADER_LINE,
        f"Date: {project.today.isoformat()}",
        revision_line(project),
        f"Result: {'FAIL' if failed else 'PASS'}",
        f"Checks: {len(checks)} run, {len(checks) - len(failed)} passed, {len(failed)} failed; {warnings} warnings, {failures} failures",
        "",
    ]
    for c in checks:
        out.append(f"- Check {c} ({TITLES[c]}): {project.status(c)}")
    if only_check_1:
        out.append("- Checks 2 to 12: not run, because the versions differ")
    if project.findings:
        out.append("")
    for check, level, file, line, text in sorted(project.findings, key=lambda f: (f[0], f[2], f[3], f[1], f[4])):
        out.append(f"- {level} (check {check}): {file}:{line}: {text}")
    write(project.root / "test-results" / "docs.md", out)
    if only_check_1:
        # An old status report must not stay next to a run that stopped.
        write(project.root / "test-results" / "status.md", [
            "Status report",
            f"Date: {project.today.isoformat()}",
            "No report: the docs check stopped at check 1, because its version is not the version in AGENTS.md.",
        ])
    else:
        write_status(project, "FAIL" if failed else "PASS", warnings, failures)
    # Write bytes, so that a console with another encoding does not stop the script.
    sys.stdout.buffer.write(("\n".join(out) + "\n").encode("utf-8", errors="replace"))
    sys.stdout.flush()
    return 1 if failed else 0


def find_root() -> Path:
    """Return the nearest folder that has AGENTS.md, from this script upward; else the current folder."""
    folder = Path(__file__).resolve().parent
    for candidate in [folder] + list(folder.parents):
        if (candidate / "AGENTS.md").is_file():
            return candidate
    return Path.cwd()


def main(arguments: List[str]) -> int:
    """Read the options, run the checks, and write the results. Returns the exit code."""
    root: Optional[Path] = None
    today = datetime.date.today()
    i = 0
    while i < len(arguments):
        if arguments[i] == "--root" and i + 1 < len(arguments):
            root = Path(arguments[i + 1]).resolve()
        elif arguments[i] == "--today" and i + 1 < len(arguments):
            try:
                if not re.match(r"^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$", arguments[i + 1]):
                    raise ValueError("not the form YYYY-MM-DD")
                today = datetime.date.fromisoformat(arguments[i + 1])
            except ValueError:
                print("check-docs: --today needs a date in the form YYYY-MM-DD")
                return 2
        else:
            print("Usage: python3 check-docs.py [--root FOLDER] [--today YYYY-MM-DD]")
            return 2
        i += 2
    project = Project(root if root is not None else find_root(), today)
    if not project.root.is_dir():
        print(f"check-docs: the folder does not exist: {project.root}")
        return 2
    versions_agree = check_1(project)
    if versions_agree:
        for check in (check_2, check_3, check_4, check_5, check_6, check_7, check_8, check_9, check_10, check_11, check_12):
            check(project)
    return write_results(project, only_check_1=not versions_agree)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
