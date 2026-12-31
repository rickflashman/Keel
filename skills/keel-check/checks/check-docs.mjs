#!/usr/bin/env node
/*
Docs check for KEEL 3.0.0

The reference docs check in JavaScript. It reads the docs of a project and
reports form problems. It changes no doc. It needs only Node.js 18 or newer,
with no package. The same checks are in check-docs.py (Python), and the 2
scripts give the same result for each fixture of the KEEL repository
(checks/fixtures/).

Usage:
    node check-docs.mjs [--root FOLDER] [--today YYYY-MM-DD]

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
*/

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HEADER_LINE = "Docs check for KEEL 3.0.0"; // the first line of the comment above

// The file names of the standard (KEEL.md, The documentation files).
const STANDARD_DOCS = [
  "SPEC.md", "ARCHITECTURE.md", "PLAN.md", "RELEASE-CHECKLIST.md", "HANDOFF.md",
  "CHANGELOG.md", "DESIGN.md", "DESIGN-GUIDE.html", "USER-GUIDE.md", "RUNBOOK.md",
  "MOCKUP.md", "RESEARCH.md",
];
const STANDARD_FOLDERS = ["decisions", "images", "plans", "handoff", "archive"];
const STANDARD_ROOT = ["README.md", "AGENTS.md", "CLAUDE.md", "KEEL.md", "AI-PROJECT-DOCS-STANDARD.md"];
const COMMON_ROOT_STEMS = ["LICENSE", "CONTRIBUTING", "SECURITY", "CODE_OF_CONDUCT"];
const DOC_EXTENSIONS = [".md", ".txt", ".rst", ".adoc", ".docx", ".pdf"];
const TOOL_TXT = /^(requirements.*|constraints.*|robots|llms|CMakeLists)\.txt$/;
// Paths of the standard that a project may not have made yet (check 4).
const NOT_MADE_YET = [
  ...STANDARD_DOCS.map((name) => "docs/" + name),
  ...STANDARD_FOLDERS.map((folder) => "docs/" + folder),
  "AGENTS.md", "CLAUDE.md", "README.md", ".github/copilot-instructions.md",
];
const MAX_COMMITS = 30; // check 2 reads at most this number of commits of a handoff file

const TITLES = {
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
};
const STALE_DAYS = 14; // checks 8 and 11 warn above this age
const PLAN_CAP = 150; // check 12 warns when docs/PLAN.md has more lines
const RETIRED_HEADING = "### Retired names and IDs";
// Folders that are not code of the project (check 10).
const NOT_CODE_FOLDERS = ["docs", "test-results", "node_modules", "vendor", "dist", "build", "target", "venv", "__pycache__"];
const MAX_TEST_FILE_BYTES = 1000000; // check 10 does not read a larger file

/**
 * The project that the script checks, and the findings.
 * Inputs: the root folder and the date of today ("YYYY-MM-DD").
 * Outputs: the list `findings`, which writeResults() prints.
 */
class Project {
  /** Keep the root folder, the docs folder, and the date, and start with no findings. */
  constructor(root, today) {
    this.root = root;
    this.docs = path.join(root, "docs");
    this.today = today;
    this.findings = []; // each one is {check, level, file, line, text}
    this.notRun = []; // parts of a check that did not run, for the status report
    // "git", "svn", or "" (none), and why a check that needs a history cannot run ("": it can run).
    [this.versionControl, this.noHistory] = findVersionControl(this);
  }

  /** Record 1 finding. level is "warning" or "failure". */
  add(check, level, file, line, text) {
    this.findings.push({ check, level, file, line, text });
  }

  /** Return "fail", "pass with warnings", or "pass" for 1 check. */
  status(check) {
    const levels = this.findings.filter((f) => f.check === check).map((f) => f.level);
    if (levels.includes("failure")) return "fail";
    return levels.includes("warning") ? "pass with warnings" : "pass";
  }

  /** Return a path from the project root, with forward slashes. */
  rel(file) {
    return path.relative(this.root, file).split(path.sep).join("/");
  }
}

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------

/** Return True when a path is a file. */
function isFile(file) {
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
}

/** Return True when a path is a folder. */
function isFolder(file) {
  try {
    return fs.statSync(file).isDirectory();
  } catch {
    return false;
  }
}

/**
 * Compare 2 texts by their characters (code points), so that the sort order
 * is the same on every machine and the same as in the Python script.
 */
function byText(a, b) {
  const first = Array.from(a);
  const second = Array.from(b);
  const count = Math.min(first.length, second.length);
  for (let i = 0; i < count; i += 1) {
    const difference = first[i].codePointAt(0) - second[i].codePointAt(0);
    if (difference !== 0) return difference < 0 ? -1 : 1;
  }
  return first.length - second.length;
}

/**
 * Return the lines of a text. Only a line feed ends a line, so that the
 * Python script and the Node.js script count the same lines.
 */
function splitLines(text) {
  if (text.startsWith("\ufeff")) text = text.slice(1); // a byte order mark is not part of the first line
  const lines = text.replaceAll("\r\n", "\n").split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  return lines;
}

/** Return the lines of a text file, or an empty list when it does not exist. */
function read(file) {
  if (!isFile(file)) return [];
  return splitLines(fs.readFileSync(file, "utf8"));
}

/** Write lines to a text file, with a line feed after each line. */
function write(file, lines) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, lines.join("\n") + "\n", "utf8");
}

/** Remove the spaces and tabs at the 2 ends of a text. The Python script removes the same characters. */
function trim(text) {
  return strip(text, " \t\r\f\v");
}

/** Return the number of words: the groups of characters between spaces. */
function countWords(lines) {
  return lines.join("\n").split(/[ \t\n\r\f\v]+/).filter((word) => word).length;
}

/** Remove the given characters from the 2 ends of a text. */
function strip(text, characters) {
  let start = 0;
  let end = text.length;
  while (start < end && characters.includes(text[start])) start += 1;
  while (end > start && characters.includes(text[end - 1])) end -= 1;
  return text.slice(start, end);
}

/**
 * Return the items of a list line, such as the Kept as is line of AGENTS.md.
 * Inputs: the lines of the file, and the text that the line starts with.
 * Outputs: the items after the colon, with commas between them. A note in
 * parentheses is not part of a name, and "(none)" gives no items.
 */
function listItems(lines, label) {
  for (const line of lines) {
    let text = trim(line).replace(/^[-*] /, "");
    if (!text.startsWith(label)) continue;
    // Remove the notes first, so that a colon or a comma in a note does not split the line.
    let previous = null;
    while (previous !== text) {
      previous = text;
      text = text.replace(/\([^()]*\)/g, "");
    }
    const colon = text.indexOf(":");
    if (colon < 0) return [];
    return text.slice(colon + 1).split(",").map((item) => strip(trim(item), "`")).filter((item) => item);
  }
  return [];
}

/** Return every file below a folder, as full paths. A link to a file or a folder is not followed. */
function walk(folder) {
  const files = [];
  let entries;
  try {
    entries = fs.readdirSync(folder, { withFileTypes: true });
  } catch {
    return files; // a folder that the script cannot read
  }
  for (const entry of entries) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

/** Return the files below a folder, sorted by their path from the project root. */
function sortedFiles(project, files) {
  return files.sort((a, b) => byText(project.rel(a), project.rel(b)));
}

/** Return README.md and every Markdown file in docs/, sorted by path. */
function theDocs(project, includeArchive) {
  let files = [];
  if (isFolder(project.docs)) {
    files = walk(project.docs).filter((file) => file.endsWith(".md"));
    if (!includeArchive) files = files.filter((file) => !project.rel(file).startsWith("docs/archive/"));
    sortedFiles(project, files);
  }
  const readme = path.join(project.root, "README.md");
  return (isFile(readme) ? [readme] : []).concat(files);
}

/** Return the indexes of the lines that are inside a PROPOSED block. */
function proposedBlockLines(lines) {
  const inside = new Set();
  let inBlock = false;
  lines.forEach((line, i) => {
    if (line.startsWith("> PROPOSED")) inBlock = true;
    else if (!line.startsWith(">")) inBlock = false;
    if (inBlock) inside.add(i);
  });
  return inside;
}

/** Return the indexes of the lines of the Retired names and IDs list of SPEC.md: its heading, to the next heading. */
function retiredListLines(lines) {
  const inside = new Set();
  let inList = false;
  lines.forEach((line, i) => {
    if (line.startsWith("#")) inList = line.startsWith(RETIRED_HEADING);
    if (inList) inside.add(i);
  });
  return inside;
}

/**
 * Return the indexes of the SPEC.md lines where an AC ID is a reference, not an AC.
 * These are the Retired names and IDs list and the lines below the Open
 * questions heading that are not in a PROPOSED block.
 */
function referenceLines(lines) {
  const inside = retiredListLines(lines);
  const proposed = proposedBlockLines(lines);
  let inQuestions = false;
  lines.forEach((line, i) => {
    if (line.startsWith("## ")) inQuestions = line.startsWith("## Open questions");
    // A PROPOSED block below the heading can add an AC: its lines are not references.
    if (inQuestions && !proposed.has(i)) inside.add(i);
  });
  return inside;
}

/** Return a path without "./" and "x/../" parts, and without an end slash. */
function normalize(file) {
  const parts = [];
  for (const part of file.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === ".." && parts.length > 0 && parts[parts.length - 1] !== "..") parts.pop();
    else parts.push(part);
  }
  return parts.join("/");
}

/** Return True when a word is a pattern, such as src/<name>/ or tests/*.js. */
function isPattern(word) {
  return /[<>*{]|\.\.\./.test(word);
}

/** Return True when a path is outside the project: /x, ~/x, or C:\x. */
function isOutside(word) {
  return /^(\/|~|[A-Za-z]:)/.test(word);
}

/**
 * Return True when a word is a path: it has a "/" and ends with "/" or a file extension.
 * A file extension is a dot, then 1 to 5 letters or digits with at least 1 letter.
 */
function isPathWord(word) {
  if (!word.includes("/")) return false;
  return word.endsWith("/") || /\.(?=[A-Za-z0-9]*[A-Za-z])[A-Za-z0-9]{1,5}$/.test(word);
}

/** Return a word without its quotes, backticks, brackets, bold and italic marks, and end punctuation. */
function cleanWord(raw) {
  const word = strip(raw, "\"'`[]()*,;:!?");
  // Keep a dot at the start (.github/), and remove a dot at the end of a sentence.
  return word.replace(/\.+$/, "");
}

/**
 * Return True when a path does not exist and must exist.
 * The check looks from the project root, then from the folder of the doc.
 * A path of the standard that is not made yet, a path in test-results/, and
 * an item on the Not used line are not missing.
 */
function pathMissing(project, word, doc, notUsed) {
  const docFolder = project.rel(path.dirname(doc));
  const candidates = [normalize(word), normalize(docFolder + "/" + word)];
  for (const candidate of candidates) {
    if (candidate === "" || fs.existsSync(path.join(project.root, candidate))) return false;
  }
  const notUsedPaths = notUsed.map((item) => normalize(item));
  for (const candidate of candidates) {
    if (NOT_MADE_YET.includes(candidate) || notUsedPaths.includes(candidate)) return false;
    if (candidate === "test-results" || candidate.startsWith("test-results/")) return false;
  }
  return true;
}

/** Return True when a file is a program that the developer can run. */
function isProgram(file) {
  if (!isFile(file)) return false;
  if (process.platform === "win32") return true;
  try {
    fs.accessSync(file, fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

/** Return True when a program is on the PATH of the machine. */
function programExists(name) {
  if (name.includes("/") || name.includes("\\")) return isProgram(name);
  const folders = (process.env.PATH || "").split(path.delimiter).filter((folder) => folder);
  // On Windows a program has an extension from PATHEXT, such as .EXE or .CMD.
  const extensions = process.platform === "win32" ? ["", ...(process.env.PATHEXT || ".EXE;.CMD;.BAT").split(";")] : [""];
  for (const folder of folders) {
    for (const extension of extensions) {
      if (isProgram(path.join(folder, name + extension))) return true;
    }
  }
  return false;
}

// --------------------------------------------------------------------------
// Version control
// --------------------------------------------------------------------------

/**
 * Run a program in the project root. Returns its output, or null when it fails.
 * environment has the environment variables of the program. Default: the variables of this script.
 */
function runProgram(project, program, argumentList, environment = process.env) {
  // The limit is high, because "svn info" of a large project gives a long text.
  const options = { cwd: project.root, env: environment, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 500 * 1024 * 1024 };
  const done = spawnSync(program, argumentList, options);
  if (done.error || done.status !== 0) return null;
  return done.stdout;
}

/** Run git in the project root. Returns its output, or null when it fails. */
function runGit(project, argumentList) {
  return runProgram(project, "git", argumentList);
}

/**
 * Run svn in the project root. Returns its output, or null when it fails.
 * Use only commands that read the local copy: a server can ask for a password, or not answer.
 */
function runSvn(project, argumentList) {
  const environment = { ...process.env };
  if (["C", "POSIX"].includes(environment.LC_ALL || environment.LC_CTYPE || environment.LANG || "C")) {
    // With no language setting, as on many build servers, svn fails on a file name such as "résumé.md".
    environment.LC_ALL = "C.UTF-8";
  }
  return runProgram(project, "svn", ["--non-interactive", ...argumentList], environment);
}

/** Return a path for the svn command. The "@" at the end lets a file name have an "@". */
function svnPath(name) {
  return name + "@";
}

/** Return the first and the last revision of the files and folders of the SVN working copy, or null. */
function svnRevisions(project) {
  const xml = runSvn(project, ["info", "--xml", "--recursive", "."]) || "";
  let range = null;
  for (const match of xml.matchAll(/<entry\b[^>]*\brevision="([0-9]+)"/g)) {
    const number = Number(match[1]);
    range = range === null ? { first: number, last: number } : { first: Math.min(range.first, number), last: Math.max(range.last, number) };
  }
  return range;
}

/**
 * Return [the version control of the project, why there is no history].
 * The first value is "git", "svn", or "" for none. The second value is empty
 * when the project has a commit.
 */
function findVersionControl(project) {
  let reason = "no version control";
  if (fs.existsSync(path.join(project.root, ".git"))) {
    if (runGit(project, ["rev-parse", "--git-dir"]) !== null) {
      const hasCommit = runGit(project, ["rev-parse", "--verify", "--quiet", "HEAD"]) !== null;
      return ["git", hasCommit ? "" : "no version control history"];
    }
    reason = "the git command does not answer";
  }
  if (fs.existsSync(path.join(project.root, ".svn"))) {
    const range = svnRevisions(project);
    // Revision 0 is an SVN repository with no commit.
    if (range !== null) return ["svn", range.last > 0 ? "" : "no version control history"];
    reason = "the svn command does not answer";
  }
  return ["", reason];
}

/** Return the text of a file in the last commit, or null when the last commit does not have it. */
function committedText(project, name) {
  if (project.versionControl === "git") return runGit(project, ["show", `HEAD:${name}`]);
  // A new file ("A" in column 1), or a file that moved, also with its folder ("+" in column 4), is
  // not in the last commit. For a moved file, BASE is the text of the file with the old name.
  // A changelist puts other lines before the line of the file, so look at the start of each line.
  if (/^(A|...\+)/m.test(runSvn(project, ["status", "--depth", "empty", svnPath(name)]) || "")) return null;
  // BASE is the text that SVN keeps in the local copy.
  return runSvn(project, ["cat", "--revision", "BASE", svnPath(name)]);
}

/** Return the date ("YYYY-MM-DD") of a moment, in the time zone of the machine. */
function localDate(moment) {
  const two = (number) => String(number).padStart(2, "0");
  return `${moment.getFullYear()}-${two(moment.getMonth() + 1)}-${two(moment.getDate())}`;
}

/** Return the date (YYYY-MM-DD) of the last commit that changed a path, or an empty text. */
function lastChange(project, paths) {
  if (project.versionControl === "git") {
    return trim((runGit(project, ["log", "-1", "--date=short", "--format=%cd", "--", ...paths]) || "").replace(/\n/g, ""));
  }
  let newest = "";
  for (const name of paths) {
    // Read each file: after a commit of 1 file, SVN keeps the old date of its folder until "svn update".
    const xml = runSvn(project, ["info", "--xml", "--recursive", svnPath(name)]) || "";
    for (const match of xml.matchAll(/<date>([0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2})/g)) {
      // SVN gives UTC. The Verified date is a date in the time zone of the developer.
      const date = localDate(new Date(match[1] + "Z"));
      if (date > newest) newest = date;
    }
  }
  return newest;
}

/** Return true when version control ignores a folder. */
function isIgnored(project, name) {
  if (project.versionControl === "git") return runGit(project, ["check-ignore", "--quiet", name + "/"]) !== null;
  if (project.versionControl === "svn") {
    const status = runSvn(project, ["status", "--no-ignore", "--depth", "empty", svnPath(name)]);
    return status !== null && status.startsWith("I");
  }
  return false;
}

/**
 * Return true when a file has uncommitted changes, or is new. The test-results folder does not count.
 * null means that the command failed, for example because of a file name that it cannot read.
 */
function hasChanges(project) {
  let names;
  let status;
  if (project.versionControl === "git") {
    // Without optional locks, git does not disturb another git command that runs now.
    status = runGit(project, ["--no-optional-locks", "status", "--porcelain"]);
    names = splitLines(status || "").map((line) => line.slice(3));
  } else {
    status = runSvn(project, ["status", "--ignore-externals"]);
    // Columns 1 and 2 are the change of the content and of the properties. "X" is an external
    // folder, and "--" starts the name of a changelist.
    names = splitLines(status || "")
      .filter((line) => line.slice(0, 2).trim() && line[0] !== "X" && line.slice(0, 2) !== "--")
      .map((line) => line.slice(8));
  }
  if (status === null) return null;
  return names.some((name) => !/^test-results([/\\]|$)/.test(name));
}

/** Return the Revision line of the results file. */
function revisionLine(project) {
  if (project.noHistory) {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    return `Revision: none (${project.noHistory}); time of the run: ${time}`;
  }
  let revision;
  if (project.versionControl === "git") {
    revision = trim((runGit(project, ["rev-parse", "--short", "HEAD"]) || "").replace(/\n/g, "")) + " (Git)";
  } else {
    // A commit changes only the revision of its own files, so 1 local copy can have several revisions.
    const { first, last } = svnRevisions(project);
    revision = first === last ? `r${last} (SVN)` : `r${first} to r${last} (SVN)`;
  }
  const changed = hasChanges(project);
  if (changed === null) return `Revision: ${revision}, uncommitted changes: unknown`;
  return `Revision: ${revision}, ${changed ? "with" : "no"} uncommitted changes`;
}

// --------------------------------------------------------------------------
// Check 1
// --------------------------------------------------------------------------

/** AGENTS.md caps and version stamp. Returns false when the versions differ. */
function check1(project) {
  const file = path.join(project.root, "AGENTS.md");
  if (!isFile(file)) {
    project.add(1, "failure", "AGENTS.md", 1, "AGENTS.md does not exist");
    return true;
  }
  const lines = read(file);
  const scriptVersion = HEADER_LINE.split(" ").pop();
  let hasStamp = false;
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/Aligned to KEEL ([0-9]+\.[0-9]+\.[0-9]+)/);
    if (!match) continue;
    if (match[1] !== scriptVersion) {
      // Only this failure: an older list of checks can give wrong findings.
      project.add(1, "failure", "AGENTS.md", i + 1, `The docs check is from KEEL ${scriptVersion}; update it to the version in AGENTS.md`);
      return false;
    }
    hasStamp = true;
    break;
  }
  if (!hasStamp) project.add(1, "failure", "AGENTS.md", 1, "no version stamp 'Aligned to KEEL X.Y.Z'");
  const words = countWords(lines);
  if (lines.length > 140 || words > 1500) {
    project.add(1, "failure", "AGENTS.md", 1, `${lines.length} lines and ${words} words; the limit is 140 lines and 1,500 words`);
  } else if (lines.length > 120 || words > 1200) {
    project.add(1, "warning", "AGENTS.md", 1, `${lines.length} lines and ${words} words; the cap is 120 lines and 1,200 words`);
  }
  return true;
}

// --------------------------------------------------------------------------
// Check 2
// --------------------------------------------------------------------------

/** Return {number, heading, text} for each bullet below a ## heading. The text is without its date. */
function handoffBullets(lines) {
  const bullets = [];
  let heading = null;
  lines.forEach((line, i) => {
    if (line.startsWith("## ")) {
      heading = trim(line.slice(3));
    } else if (heading !== null && line.startsWith("- ")) {
      const text = trim(line.slice(2)).replace(/^\([0-9]{4}-[0-9]{2}-[0-9]{2}\)[ \t]*/, "");
      bullets.push({ number: i + 1, heading, text });
    }
  });
  return bullets;
}

/** Return the Last updated line of a handoff file, or an empty text. */
function lastUpdated(lines) {
  for (const line of lines) {
    if (line.startsWith("Last updated:")) return trim(line);
  }
  return "";
}

/**
 * Return the state of a handoff file after 1 more version of its text.
 * A state is {updated: the Last updated line, bullets: Map of text to carry count}.
 * Inputs: the state before (null at the start), and the lines of the file.
 */
function nextState(previous, lines) {
  const texts = [];
  for (const bullet of handoffBullets(lines)) {
    if (!texts.includes(bullet.text)) texts.push(bullet.text);
  }
  const updated = lastUpdated(lines);
  const bullets = new Map();
  if (previous === null) {
    for (const text of texts) bullets.set(text, 0);
    return { updated, bullets };
  }
  const old = previous.bullets;
  const allOldAreThere = [...old.keys()].every((text) => texts.includes(text));
  const noNewBullet = texts.every((text) => old.has(text));
  if (allOldAreThere && noNewBullet) {
    // Only other lines changed, or this is a second run: not a new version. Keep the old Last updated
    // line, so that a new line with the old bullets does not hide the carry when a bullet changes next.
    for (const text of texts) bullets.set(text, old.get(text));
    return { updated: previous.updated, bullets };
  }
  if (updated === previous.updated && (updated || allOldAreThere)) {
    // An edit in the same session (or an upgrade that adds Waiting bullets) belongs to the version that is there.
    for (const text of texts) bullets.set(text, old.has(text) ? old.get(text) : 0);
  } else {
    for (const text of texts) bullets.set(text, old.has(text) ? old.get(text) + 1 : 0);
  }
  return { updated, bullets };
}

/** Return True when 2 states are the same. */
function sameState(a, b) {
  if (a === null || b === null) return a === b;
  if (a.updated !== b.updated || a.bullets.size !== b.bullets.size) return false;
  for (const [text, carry] of a.bullets) {
    if (b.bullets.get(text) !== carry) return false;
  }
  return true;
}

/** Return the snapshot file of a handoff file. */
function snapshotPath(project, handoff) {
  if (path.basename(path.dirname(handoff)) === "handoff") {
    return path.join(project.root, "test-results", `handoff-previous-${path.basename(handoff, ".md")}.md`);
  }
  return path.join(project.root, "test-results", "handoff-previous.md");
}

/** Return the state in a snapshot file, or null when the file does not exist. */
function readSnapshot(file) {
  if (!isFile(file)) return null;
  const state = { updated: "", bullets: new Map() };
  for (const line of read(file)) {
    if (line.startsWith("@ ")) state.updated = line.slice(2);
    const match = line.match(/^- ([0-9]+) \| ([\s\S]*)$/); // [\s\S]: every character, also a line separator
    if (match) state.bullets.set(match[2], Number(match[1]));
  }
  return state;
}

/** Write the state of a handoff file to its snapshot file. */
function writeSnapshot(project, file, handoff, state) {
  const out = [
    `> Docs check: snapshot of ${project.rel(handoff)}. The docs check writes this file. Do not edit it.`,
    "",
    "@ " + state.updated,
  ];
  for (const [text, carry] of state.bullets) out.push(`- ${carry} | ${text}`);
  write(file, out);
}

/**
 * Return the state of a handoff file from its git history, or null when it has no history.
 * SVN gives null: its history is on the server.
 */
function historyState(project, handoff) {
  if (project.versionControl !== "git") return null;
  const name = project.rel(handoff);
  // A file that version control excludes now can have old commits. Then the snapshot is the record.
  if (runGit(project, ["cat-file", "-e", `HEAD:${name}`]) === null) return null;
  const log = runGit(project, ["log", `--max-count=${MAX_COMMITS}`, "--format=%H", "--", name]);
  const commits = (log || "").split(/\s+/).filter((commit) => commit);
  if (commits.length === 0) return null;
  let state = null;
  for (const commit of commits.reverse()) { // the oldest commit first
    const text = runGit(project, ["show", `${commit}:${name}`]);
    if (text !== null) state = nextState(state, splitLines(text)); // null: this commit deleted the file
  }
  return state;
}

/** Handoff files: cap, dated bullets, and carried bullets. */
function check2(project) {
  const files = [path.join(project.docs, "HANDOFF.md")];
  const folder = path.join(project.docs, "handoff");
  if (isFolder(folder)) {
    const names = fs.readdirSync(folder).filter((name) => name.endsWith(".md") && isFile(path.join(folder, name)));
    files.push(...sortedFiles(project, names.map((name) => path.join(folder, name))));
  }
  for (const file of files) {
    const lines = read(file);
    if (lines.length === 0) continue;
    const name = project.rel(file);
    if (lines.length > 50) project.add(2, "failure", name, 1, `${lines.length} lines; the limit is 50`);
    else if (lines.length > 40) project.add(2, "warning", name, 1, `${lines.length} lines; the cap is 40`);
    const bullets = handoffBullets(lines);
    for (const bullet of bullets) {
      if (!/^- \([0-9]{4}-[0-9]{2}-[0-9]{2}\)/.test(lines[bullet.number - 1])) {
        project.add(2, "failure", name, bullet.number, "bullet with no date");
      }
    }
    let before = historyState(project, file);
    let state;
    if (before !== null) {
      state = nextState(before, lines);
    } else {
      const snapshot = snapshotPath(project, file);
      before = readSnapshot(snapshot);
      state = nextState(before, lines);
      if (!sameState(state, before)) writeSnapshot(project, snapshot, file, state);
    }
    const reported = new Set();
    for (const bullet of bullets) {
      if (reported.has(bullet.text) || (bullet.heading === "Waiting" && bullet.text.includes("PROPOSED"))) continue;
      reported.add(bullet.text);
      const carry = state.bullets.get(bullet.text) || 0;
      if (carry === 1) project.add(2, "warning", name, bullet.number, "bullet carried forward 1 time; move it or delete it");
      else if (carry >= 2) project.add(2, "failure", name, bullet.number, "bullet carried forward 2 times; move it or delete it");
    }
  }
}

// --------------------------------------------------------------------------
// Check 3
// --------------------------------------------------------------------------

/** Each AC in SPEC.md has a row in RELEASE-CHECKLIST.md, and each row has an AC. */
function check3(project) {
  const spec = path.join(project.docs, "SPEC.md");
  const checklist = path.join(project.docs, "RELEASE-CHECKLIST.md");
  for (const file of [spec, checklist]) {
    if (!isFile(file)) project.add(3, "failure", project.rel(file), 1, "the file does not exist");
  }
  if (!isFile(spec) || !isFile(checklist)) return;
  const specLines = read(spec);
  const skip = new Set([...proposedBlockLines(specLines), ...referenceLines(specLines)]);
  const specAcs = new Map();
  specLines.forEach((line, i) => {
    if (skip.has(i)) return;
    for (const match of line.matchAll(/\bAC-[0-9]+\b/g)) {
      if (!specAcs.has(match[0])) specAcs.set(match[0], i + 1);
    }
  });
  const rows = new Map();
  read(checklist).forEach((line, i) => {
    const match = line.match(/^\|[ \t]*(AC-[0-9]+)[ \t]*\|/);
    if (match && !rows.has(match[1])) rows.set(match[1], i + 1);
  });
  for (const [ac, number] of specAcs) {
    if (!rows.has(ac)) project.add(3, "failure", "docs/SPEC.md", number, `${ac} has no row in RELEASE-CHECKLIST.md`);
  }
  for (const [ac, number] of rows) {
    if (!specAcs.has(ac)) project.add(3, "failure", "docs/RELEASE-CHECKLIST.md", number, `${ac} is not in SPEC.md`);
  }
}

// --------------------------------------------------------------------------
// Check 4
// --------------------------------------------------------------------------

/** Return {number, header, cells} for each row of the area map table. */
function areaMapRows(lines) {
  const rows = [];
  let header = [];
  let inMap = false;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.startsWith("#") && line.includes("Area map")) {
      inMap = true;
      continue;
    }
    if (inMap && line.startsWith("#")) break;
    if (inMap && line.startsWith("|")) {
      let inner = trim(line);
      inner = inner.endsWith("|") ? inner.slice(1, -1) : inner.slice(1);
      const cells = inner.split("|").map((cell) => trim(cell));
      if (header.length === 0) header = cells;
      else if (/[^-: ]/.test(cells.join(""))) rows.push({ number: i + 1, header, cells }); // not the line of dashes below the header
    }
  }
  return rows;
}

// Commands of the shell itself. They are not programs on the PATH.
const SHELL_COMMANDS = ["cd", "export", "source", ".", "set", "echo", "exit", "test"];

/** Return a line without its code spans, because a link in code is not a link. */
function withoutCodeSpans(line) {
  return line.replace(/`[^`]*`/g, "``");
}

/** Return the targets of the Markdown links and images of a line. */
function linkTargets(full) {
  const line = withoutCodeSpans(full);
  const targets = [];
  for (const match of line.matchAll(/\[[^\]]*\]\(<([^>]*)>(?:[ \t]+"[^"]*")?\)/g)) targets.push(match[1]); // [text](<target>)
  for (const match of line.matchAll(/\[[^\]]*\]\(([^)<>\s]+)(?:[ \t]+"[^"]*")?\)/g)) targets.push(match[1]); // [text](target) and ![text](target)
  const reference = line.match(/^ {0,3}\[[^\]^][^\]]*\]:[ \t]*(\S+)/); // [name]: target, but not the footnote [^1]: text
  if (reference) targets.push(reference[1]);
  return targets.map((target) => target.replaceAll("%20", " "));
}

/** A command names paths that exist, or its first word is a program on the PATH or a file in the project. */
function checkCommand(project, command, name, number, doc, notUsed) {
  const words = command.split(" ").map((word) => strip(word, "\"'")).filter((word) => word);
  // A word such as NODE_ENV=test before the program is a setting, not the program.
  while (words.length > 0 && /^[A-Za-z_][A-Za-z0-9_]*=/.test(words[0])) words.shift();
  if (words.length === 0) return;
  const paths = words.filter((w) => isPathWord(w) && !w.startsWith("-") && !w.includes("://") && !isPattern(w) && !isOutside(w));
  if (paths.length > 0) {
    for (const word of paths) {
      if (pathMissing(project, word, doc, notUsed)) {
        project.add(4, "failure", name, number, `the command names a path that does not exist: ${word}`);
      }
    }
  } else if (!SHELL_COMMANDS.includes(words[0]) && !programExists(words[0]) && !fs.existsSync(path.join(project.root, normalize(words[0])))) {
    project.add(4, "failure", name, number, `the program of the command does not exist: ${words[0]}`);
  }
}

/** Link targets, area map paths, and commands exist. */
function check4(project) {
  const notUsed = listItems(read(path.join(project.root, "AGENTS.md")), "Not used");
  for (const doc of theDocs(project, false)) {
    const name = project.rel(doc);
    let inCodeBlock = false;
    read(doc).forEach((line, i) => {
      if (line.replace(/^ +/, "").startsWith("```")) {
        inCodeBlock = !inCodeBlock;
        return;
      }
      if (inCodeBlock) return; // a link in a code block is not a link
      for (const full of linkTargets(line)) {
        if (/^[A-Za-z][A-Za-z0-9+.-]*:/.test(full) || full.startsWith("#")) continue; // a URL or an anchor
        const target = full.split("#")[0];
        if (target && !isOutside(target) && pathMissing(project, target, doc, notUsed)) {
          project.add(4, "failure", name, i + 1, `link target does not exist: ${target}`);
        }
      }
    });
  }
  const arch = path.join(project.docs, "ARCHITECTURE.md");
  const lines = read(arch);
  for (const row of areaMapRows(lines)) {
    const count = Math.min(row.header.length, row.cells.length);
    for (let c = 0; c < count; c += 1) {
      const cell = row.cells[c];
      if (row.header[c].startsWith("Command")) {
        const match = cell.match(/`([^`]+)`/);
        if (match) checkCommand(project, match[1], "docs/ARCHITECTURE.md", row.number, arch, notUsed);
        continue;
      }
      for (const raw of cell.split(" ")) {
        const word = cleanWord(raw);
        if (raw.includes("](") || !isPathWord(word) || isPattern(word) || isOutside(word) || word.includes("://")) continue;
        if (pathMissing(project, word, arch, notUsed)) {
          project.add(4, "failure", "docs/ARCHITECTURE.md", row.number, `area map path does not exist: ${word}`);
        }
      }
    }
  }
  // The commands in the code blocks of the Commands section.
  let inCommands = false;
  let inCode = false;
  let continued = false;
  lines.forEach((line, i) => {
    if (line.startsWith("## ")) {
      inCommands = trim(line) === "## Commands";
      inCode = false;
    } else if (inCommands && line.startsWith("```")) {
      inCode = !inCode;
      continued = false;
    } else if (inCommands && inCode) {
      const text = trim(line);
      // A line after a line that ends with "\\" is the rest of that command.
      if (text && !text.startsWith("#") && !continued) {
        checkCommand(project, text.replace(/\\+$/, ""), "docs/ARCHITECTURE.md", i + 1, arch, notUsed);
      }
      continued = text.endsWith("\\");
    }
  });
}

// --------------------------------------------------------------------------
// Checks 5 to 9
// --------------------------------------------------------------------------

/** Each file in docs/ and each doc file in the root is a file of the standard or is kept as is. */
function check5(project) {
  const kept = listItems(read(path.join(project.root, "AGENTS.md")), "Kept as is").map((item) => normalize(item));
  if (isFolder(project.docs)) {
    for (const file of sortedFiles(project, walk(project.docs))) {
      const name = project.rel(file);
      const parts = name.split("/").slice(1); // the parts below docs/
      if (parts.some((part) => part.startsWith("."))) continue;
      if (parts.length > 1 && STANDARD_FOLDERS.includes(parts[0])) continue;
      if (parts.length === 1 && STANDARD_DOCS.includes(parts[0])) continue;
      if (kept.includes(name)) continue;
      project.add(5, "failure", name, 1, "not a file of the standard and not on the Kept as is line (a candidate to absorb)");
    }
  }
  const names = fs.readdirSync(project.root).filter((name) => isFile(path.join(project.root, name))).sort(byText);
  for (const name of names) {
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const extension = dot > 0 ? name.slice(dot).toLowerCase() : "";
    if (name.startsWith(".") || !DOC_EXTENSIONS.includes(extension) || TOOL_TXT.test(name)) continue;
    if (STANDARD_ROOT.includes(name) || name.startsWith("UPGRADING") || COMMON_ROOT_STEMS.includes(stem.toUpperCase())) continue;
    if (kept.includes(name)) continue;
    project.add(5, "failure", name, 1, "doc file in the root that is not a file of the standard and not on the Kept as is line");
  }
}

/** Return True when the first line with text starts with an HTML tag or with an image. */
function isPresentationReadme(lines) {
  for (const line of lines) {
    const text = trim(line);
    if (text) return /^(<[A-Za-z!]|!\[|\[!\[)/.test(text);
  }
  return false;
}

/** The first line of every doc is a header line. */
function check6(project) {
  const kept = listItems(read(path.join(project.root, "AGENTS.md")), "Kept as is").map((item) => normalize(item));
  for (const doc of theDocs(project, false)) {
    const name = project.rel(doc);
    if (kept.includes(name) || name.startsWith("docs/decisions/")) continue;
    const lines = read(doc);
    if (lines.length > 0 && /^> [^:]+: \S/.test(lines[0])) continue;
    if (name === "README.md" && isPresentationReadme(lines)) continue;
    project.add(6, "failure", name, 1, "the first line is not a header line of the form '> Name: text'");
  }
}

/** No copy of a doc of the standard with a suffix at the top level of docs/. */
function check7(project) {
  if (!isFolder(project.docs)) return;
  const names = fs.readdirSync(project.docs).filter((name) => isFile(path.join(project.docs, name))).sort(byText);
  for (const name of names) {
    if (STANDARD_DOCS.includes(name)) continue;
    const lower = name.toLowerCase();
    for (const original of STANDARD_DOCS) {
      const stem = original.slice(0, original.lastIndexOf(".")).toLowerCase();
      if (lower.startsWith(stem) && ["-", "_", " ", "("].includes(lower.slice(stem.length, stem.length + 1))) {
        project.add(7, "failure", "docs/" + name, 1, `a second version of ${original}; keep 1 file`);
        break;
      }
    }
  }
}

/** Return the number of days from 1970-01-01 to a date, or null when the date does not exist. */
function dayNumber(year, month, day) {
  const time = Date.UTC(year, month - 1, day);
  const date = new Date(time);
  // Date.UTC changes February 30 to March 2, so compare the parts.
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return Math.round(time / 86400000);
}

/** Return {number, text} for each line of accepted text: not in a PROPOSED block, not blank, not the Verified line. */
function acceptedLines(lines) {
  const proposed = proposedBlockLines(lines);
  return lines
    .map((line, i) => ({ number: i + 1, text: trim(line), inside: proposed.has(i), verified: line.startsWith("Verified:") }))
    .filter((line) => !line.inside && line.text && !line.verified);
}

/** Return the text of each PROPOSED block. */
function proposedBlocks(lines) {
  const blocks = [];
  const inside = proposedBlockLines(lines);
  lines.forEach((line, i) => {
    if (line.startsWith("> PROPOSED")) blocks.push(trim(line));
    else if (inside.has(i)) blocks[blocks.length - 1] += "\n" + trim(line);
  });
  return blocks;
}

/**
 * Return the first line where accepted text changed with no PROPOSED block before it, or null.
 * Inputs: the lines of the file in the last commit, and its lines now.
 */
function changedLine(before, now) {
  const old = acceptedLines(before);
  const current = acceptedLines(now);
  if (old.length === current.length && old.every((line, i) => line.text === current[i].text)) return null;
  const blocks = proposedBlocks(now);
  // The developer accepted or rejected a block, so the change can come from it.
  if (proposedBlocks(before).some((block) => !blocks.includes(block))) return null;
  for (let i = 0; i < current.length; i += 1) {
    if (i >= old.length || old[i].text !== current[i].text) return current[i].number;
  }
  return Math.max(now.length, 1); // lines at the end of the file were removed
}

/** PROPOSED blocks that are old or have no date, and accepted text that changed with no block, are warnings. */
function check8(project) {
  const names = ["SPEC.md", "DESIGN.md"].filter((name) => isFile(path.join(project.docs, name)));
  if (names.length > 0 && project.noHistory) {
    project.notRun.push(`Not run: accepted text that changed with no PROPOSED block (${project.noHistory})`);
  } else {
    for (const name of names) {
      const before = committedText(project, "docs/" + name);
      const number = before !== null ? changedLine(splitLines(before), read(path.join(project.docs, name))) : null;
      if (number !== null) {
        project.add(8, "warning", "docs/" + name, number, "accepted text changed since the last commit, with no PROPOSED block before it");
      }
    }
  }
  const [year, month, day] = project.today.split("-").map(Number);
  const todayNumber = dayNumber(year, month, day);
  for (const name of ["SPEC.md", "DESIGN.md"]) {
    read(path.join(project.docs, name)).forEach((line, i) => {
      if (!line.startsWith("> PROPOSED")) return;
      const match = line.match(/^> PROPOSED ([0-9]{4})-([0-9]{2})-([0-9]{2})/);
      if (!match) {
        project.add(8, "warning", "docs/" + name, i + 1, "PROPOSED block with no date");
        return;
      }
      const number = Number(match[1]) >= 1000 ? dayNumber(Number(match[1]), Number(match[2]), Number(match[3])) : null;
      if (number === null) {
        project.add(8, "warning", "docs/" + name, i + 1, "PROPOSED block with a date that does not exist");
        return;
      }
      const age = todayNumber - number;
      if (age > STALE_DAYS) project.add(8, "warning", "docs/" + name, i + 1, `PROPOSED block is ${age} days old`);
    });
  }
}

const SECRET = /(password|secret|api_key|token)[A-Za-z0-9_]*[ \t"'`*]*[=:][ \t"'`*]*([^ \t"'`*]{8,})/gi;
const PRIVATE_KEY = /-----BEGIN [A-Z ]*PRIVATE KEY-----/;

/** Return True when a value is a placeholder, not a secret. */
function isPlaceholder(value) {
  if (["<", "(", "{", "${"].some((start) => value.startsWith(start))) return true;
  return ["REPLACE_WITH_", "CHANGE_ME", "YOUR_"].some((start) => value.toUpperCase().startsWith(start));
}

/** Return the id of a line for the Checked, not secrets list. */
function skipId(line) {
  return createHash("sha256").update(trim(line), "utf8").digest("hex").slice(0, 8);
}

/** No assignment-shaped secret in the docs or the AI rules files. */
function check9(project) {
  const skips = listItems(read(path.join(project.docs, "ARCHITECTURE.md")), "Checked, not secrets");
  const files = theDocs(project, true);
  for (const name of ["AGENTS.md", "CLAUDE.md", ".github/copilot-instructions.md"]) {
    if (isFile(path.join(project.root, name))) files.push(path.join(project.root, name));
  }
  for (const doc of files) {
    const name = project.rel(doc);
    read(doc).forEach((line, i) => {
      let found = null;
      if (PRIVATE_KEY.test(line)) {
        found = "private key header";
      } else {
        for (const match of line.matchAll(SECRET)) {
          // The pattern counts UTF-16 units. Count characters, as the Python script does: an emoji is 1 character.
          if ([...match[2]].length >= 8 && !isPlaceholder(match[2])) {
            found = `looks like a secret: ${match[1]} with a value`;
            break;
          }
        }
      }
      if (found === null) return;
      const lineId = skipId(line);
      if (skips.includes(`${name}#${lineId}`)) return;
      project.add(9, "failure", name, i + 1, `${found} (skip id ${lineId})`);
    });
  }
}

// --------------------------------------------------------------------------
// Shared readers for checks 10 and 11 and the status report
// --------------------------------------------------------------------------

/** Return the day number of a date "YYYY-MM-DD", or null when the date does not exist. */
function dayNumberOf(text) {
  const match = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.exec(text);
  if (!match || Number(match[1]) < 1000) return null;
  return dayNumber(Number(match[1]), Number(match[2]), Number(match[3]));
}

/** Return the number of days from a date "YYYY-MM-DD" to today, or null when the date does not exist. */
function ageInDays(project, text) {
  const number = dayNumberOf(text);
  if (number === null || number > dayNumberOf(project.today)) return null; // no date, or a date after today
  return dayNumberOf(project.today) - number;
}

/** Return the first "YYYY-MM-DD" in a text, or null. */
function firstDate(text) {
  const match = text.match(/[0-9]{4}-[0-9]{2}-[0-9]{2}/);
  return match ? match[0] : null;
}

/**
 * Return {number, header, cells} for each row of each Markdown table.
 * The first line of a group of lines that start with "|" is the header.
 * The line of dashes below it is not a row.
 */
function tableRows(lines) {
  const rows = [];
  let header = [];
  lines.forEach((line, i) => {
    if (!line.startsWith("|")) {
      header = [];
      return;
    }
    let inner = trim(line);
    inner = inner.endsWith("|") ? inner.slice(1, -1) : inner.slice(1);
    const cells = inner.split("|").map((cell) => trim(cell));
    if (header.length === 0) header = cells;
    else if (/[^-: ]/.test(cells.join(""))) rows.push({ number: i + 1, header, cells });
  });
  return rows;
}

/** Return the rows of the work board tables: the tables with a Status column and a Started column. */
function workBoardRows(lines) {
  return tableRows(lines).filter((row) => hasColumn(row.header, "Status") && hasColumn(row.header, "Started"));
}

/** Return True when a table has a column whose header starts with the given text. */
function hasColumn(header, start) {
  return header.some((column) => column.startsWith(start));
}

/** Return the cell of the column whose header starts with the given text, or an empty text. */
function cellOf(header, cells, start) {
  const count = Math.min(header.length, cells.length);
  for (let c = 0; c < count; c += 1) {
    if (header[c].startsWith(start)) return cells[c];
  }
  return "";
}

/**
 * Return the paths in a cell of the area map that exist in the project, from the project root.
 * A word is a path here when it is a path of check 4 (it has a "/" and ends
 * with "/" or a file extension), or when it is the name of a file. A plain
 * word that is also the name of a folder, such as "build" in a sentence, is
 * not a path.
 */
function mapPaths(project, cell) {
  const paths = [];
  for (const raw of cell.split(" ")) {
    const cleaned = cleanWord(raw);
    const word = normalize(cleaned);
    if (raw.includes("](") || !word || isPattern(word) || isOutside(word) || word.includes("://")) continue;
    if (word === ".." || word.startsWith("../")) continue; // a path outside the project
    const full = path.join(project.root, word);
    const exists = isPathWord(cleaned) ? fs.existsSync(full) : isFile(full);
    if (exists && !paths.includes(word)) paths.push(word);
  }
  return paths;
}

/** Return a Map of AC ID to line number for the ACs in SPEC.md. withProposed adds the ACs in PROPOSED blocks. */
function specAcs(project, withProposed) {
  const lines = read(path.join(project.docs, "SPEC.md"));
  const skip = referenceLines(lines); // a retired ID, or an ID in an open question, is not an AC
  if (!withProposed) for (const i of proposedBlockLines(lines)) skip.add(i);
  const acs = new Map();
  lines.forEach((line, i) => {
    if (skip.has(i)) return;
    for (const match of line.matchAll(/\bAC-[0-9]+\b/g)) {
      if (!acs.has(match[0])) acs.set(match[0], i + 1);
    }
  });
  return acs;
}

/**
 * Return the files of a path, from the project root, sorted. A file gives itself.
 * A link, and a name below the path that starts with a dot, are not followed.
 */
function filesBelow(project, name) {
  const start = path.join(project.root, name);
  let stat;
  try {
    stat = fs.lstatSync(start);
  } catch {
    return [];
  }
  if (stat.isSymbolicLink()) return [];
  if (stat.isFile()) return [name];
  if (!stat.isDirectory()) return [];
  // The dot rule is for names below the named path. The named path itself can be in .github/.
  const files = walk(start).filter(
    (file) => !path.relative(start, file).split(path.sep).some((part) => part.startsWith(".")),
  );
  return files.map((file) => project.rel(file)).sort(byText);
}

// --------------------------------------------------------------------------
// Check 10
// --------------------------------------------------------------------------

/** Return the plain folder names and paths of .gitignore: the lines with no pattern character. */
function ignoredFolders(project) {
  const names = [];
  for (const line of read(path.join(project.root, ".gitignore"))) {
    const text = trim(line);
    if (!text || text.startsWith("#") || /[*?[\]!]/.test(text)) continue;
    names.push(normalize(text));
  }
  return names;
}

/**
 * Return True when a folder, as a path from the project root, can hold code of the project.
 * With version control, its command also answers, because it knows the patterns.
 */
function isCodeFolder(project, name, ignored) {
  const last = name.split("/").pop();
  if (last.startsWith(".") || NOT_CODE_FOLDERS.includes(last)) return false;
  if (ignored.includes(name) || ignored.includes(last)) return false;
  return !isIgnored(project, name);
}

/**
 * Return the AC IDs that a text names, in order.
 * An ID is "AC-" and digits, with no letter or digit before it and no digit
 * after it, so test_AC-8.py names AC-8. "AC-3 to AC-5" names AC-3, AC-4, and AC-5.
 */
function namedAcs(text) {
  const acs = [];
  for (const match of text.matchAll(/(?<![A-Za-z0-9])AC-([0-9]+)(?: to AC-([0-9]+))?(?![0-9])/g)) {
    const first = Number(match[1]);
    const last = match[2] ? Number(match[2]) : first;
    // A range of more than 100 IDs is a mistake in the text, not a range.
    const numbers = [];
    if (first <= last && last <= first + 100) {
      for (let number = first; number <= last; number += 1) numbers.push(number);
    } else {
      numbers.push(first, last);
    }
    for (const number of numbers) {
      if (!acs.includes(`AC-${number}`)) acs.push(`AC-${number}`);
    }
  }
  return acs;
}

/** ACs with no test, tests that name an AC that does not exist, and code folders in no area map row. */
function check10(project) {
  const arch = path.join(project.docs, "ARCHITECTURE.md");
  const rows = areaMapRows(read(arch));
  const accepted = specAcs(project, false);
  const known = specAcs(project, true);

  // The test files are the files in the Tests column of the area map.
  const testFiles = [];
  for (const row of rows) {
    for (const name of mapPaths(project, cellOf(row.header, row.cells, "Tests"))) {
      for (const file of filesBelow(project, name)) {
        if (!testFiles.includes(file)) testFiles.push(file);
      }
    }
  }
  const cited = new Set();
  for (const file of testFiles.sort(byText)) {
    const full = path.join(project.root, file);
    try {
      if (fs.statSync(full).size > MAX_TEST_FILE_BYTES) continue;
    } catch {
      continue; // a file that the script cannot read
    }
    const reported = new Set();
    for (const ac of namedAcs(file)) cited.add(ac);
    read(full).forEach((line, i) => {
      for (const ac of namedAcs(line)) {
        cited.add(ac);
        if (known.size > 0 && !known.has(ac) && !reported.has(ac)) {
          reported.add(ac);
          project.add(10, "warning", file, i + 1, `the test names ${ac}, which is not in SPEC.md`);
        }
      }
    });
  }

  // An AC whose release check is only manual needs no test.
  const manual = new Set();
  for (const row of tableRows(read(path.join(project.docs, "RELEASE-CHECKLIST.md")))) {
    // Read the Method column. A table with no Method column gives the whole row.
    const method = (hasColumn(row.header, "Method") ? cellOf(row.header, row.cells, "Method") : row.cells.join(" ")).toLowerCase();
    if (/^AC-[0-9]+$/.test(row.cells[0]) && method.includes("manual") && !method.includes("automated") && !method.includes("both")) {
      manual.add(row.cells[0]);
    }
  }
  if (rows.length > 0) {
    for (const [ac, number] of accepted) {
      if (!cited.has(ac) && !manual.has(ac)) project.add(10, "warning", "docs/SPEC.md", number, `${ac} has no test that names it`);
    }
  }

  // Code folders that no row of the area map names.
  const named = [];
  for (const row of rows) {
    for (const start of ["Code", "Entry", "Tests"]) {
      for (const name of mapPaths(project, cellOf(row.header, row.cells, start))) {
        if (!named.includes(name)) named.push(name);
      }
    }
  }
  if (named.length === 0) return;
  const ignored = ignoredFolders(project);
  const mapLine = rows[0].number > 2 ? rows[0].number - 2 : 1;

  /** Warn for each folder below this one that the area map does not name. Stops below 3 levels. */
  function visit(folder, depth) {
    let entries;
    try {
      entries = fs.readdirSync(folder, { withFileTypes: true }).filter((entry) => entry.isDirectory());
    } catch {
      return; // a folder that the script cannot read
    }
    for (const full of sortedFiles(project, entries.map((entry) => path.join(folder, entry.name)))) {
      const name = project.rel(full);
      if (!isCodeFolder(project, name, ignored)) continue;
      if (named.some((n) => name === n || name.startsWith(n + "/"))) continue; // a row names this folder, or a folder above it
      if (named.some((n) => n.startsWith(name + "/"))) {
        if (depth < 3) visit(full, depth + 1); // a row names a part of this folder: look at the other parts
        continue;
      }
      project.add(10, "warning", "docs/ARCHITECTURE.md", mapLine, `the folder ${name}/ is in no row of the area map`);
    }
  }

  visit(project.root, 1);
}

// --------------------------------------------------------------------------
// Check 11
// --------------------------------------------------------------------------

/** Return {date, number}: the Verified date of a doc or null, and the line number of its Verified line or 1. */
function verifiedDate(project, name) {
  let number = 1;
  const lines = read(path.join(project.docs, name));
  for (let i = 0; i < lines.length; i += 1) {
    if (!lines[i].startsWith("Verified:")) continue;
    const match = lines[i].match(/^Verified:[ \t]*([0-9]{4}-[0-9]{2}-[0-9]{2})/);
    if (match && dayNumberOf(match[1]) !== null) return { date: match[1], number: i + 1 };
    if (number === 1) number = i + 1;
  }
  return { date: null, number };
}

/** Return a doc and each Markdown file of a folder in docs/ that exists, sorted. */
function docAndFolder(project, docName, folderName) {
  const doc = path.join(project.docs, docName);
  const files = isFile(doc) ? [doc] : [];
  const folder = path.join(project.docs, folderName);
  if (isFolder(folder)) {
    const names = fs.readdirSync(folder).filter((name) => name.endsWith(".md") && isFile(path.join(folder, name)));
    files.push(...sortedFiles(project, names.map((name) => path.join(folder, name))));
  }
  return files;
}

/** Return docs/PLAN.md and each docs/plans/*.md that exists, sorted. */
function planFiles(project) {
  return docAndFolder(project, "PLAN.md", "plans");
}

/** Return docs/HANDOFF.md and each docs/handoff/*.md that exists, sorted. */
function handoffFiles(project) {
  return docAndFolder(project, "HANDOFF.md", "handoff");
}

/** Return the date in the Verified cell of an area map row, or null when the cell has no date that exists. */
function rowVerified(header, cells) {
  const text = firstDate(cellOf(header, cells, "Verified"));
  return text && dayNumberOf(text) !== null ? text : null;
}

/** Verified dates, areas that changed after the Verified date, old handoff files, and old In progress rows. */
function check11(project) {
  for (const name of ["SPEC.md", "ARCHITECTURE.md"]) {
    if (isFile(path.join(project.docs, name))) {
      const verified = verifiedDate(project, name);
      if (verified.date === null) {
        project.add(11, "warning", "docs/" + name, verified.number, "the doc has no Verified date: no developer review is recorded");
      }
    }
  }

  // An area whose code changed after the Verified date of ARCHITECTURE.md.
  const date = verifiedDate(project, "ARCHITECTURE.md").date;
  const rows = areaMapRows(read(path.join(project.docs, "ARCHITECTURE.md")));
  const hasRowDate = rows.some((row) => rowVerified(row.header, row.cells) !== null);
  if ((date !== null || hasRowDate) && rows.length > 0) {
    if (project.noHistory) {
      project.notRun.push(`Not run: areas that changed after the Verified date (${project.noHistory})`);
    } else if (project.versionControl === "git" && trim((runGit(project, ["rev-parse", "--is-shallow-repository"]) || "").replace(/\n/g, "")) === "true") {
      // A shallow clone has only the last commits, so each path looks changed in the last commit.
      project.notRun.push("Not run: areas that changed after the Verified date (the clone is shallow)");
    } else {
      for (const row of rows) {
        const paths = mapPaths(project, cellOf(row.header, row.cells, "Code"));
        if (paths.length === 0) continue;
        // The later of the date of the row and the date of the doc: a review of the doc covers each row.
        const dates = [rowVerified(row.header, row.cells), date].filter((d) => d !== null).sort();
        if (dates.length === 0) continue;
        const areaDate = dates[dates.length - 1];
        const changed = lastChange(project, paths);
        if (dayNumberOf(changed) !== null && changed > areaDate) {
          const area = cellOf(row.header, row.cells, "Area") || row.cells[0];
          project.add(11, "warning", "docs/ARCHITECTURE.md", row.number, `the area ${area} changed on ${changed}, after the Verified date ${areaDate}`);
        }
      }
    }
  }

  for (const file of handoffFiles(project)) {
    const lines = read(file);
    for (let i = 0; i < lines.length; i += 1) {
      if (!lines[i].startsWith("Last updated:")) continue;
      const dateText = firstDate(lines[i]);
      const age = dateText ? ageInDays(project, dateText) : null;
      if (age !== null && age > STALE_DAYS) {
        project.add(11, "warning", project.rel(file), i + 1, `the handoff file is ${age} days old; close the session or delete the file`);
      }
      break;
    }
  }

  for (const file of planFiles(project)) {
    for (const row of workBoardRows(read(file))) {
      if (cellOf(row.header, row.cells, "Status").toLowerCase() !== "in progress") continue;
      const dateText = firstDate(cellOf(row.header, row.cells, "Started"));
      const age = dateText ? ageInDays(project, dateText) : null;
      if (age !== null && age > STALE_DAYS) {
        project.add(11, "warning", project.rel(file), row.number, `the work board row is In progress for ${age} days`);
      }
    }
  }
}

// --------------------------------------------------------------------------
// Check 12
// --------------------------------------------------------------------------

const NAME_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_";

/** Return true when a line has the name, with no letter, digit, or "_" before it or after it. */
function hasName(line, name) {
  let start = line.indexOf(name);
  while (start !== -1) {
    const end = start + name.length;
    const before = start > 0 ? line[start - 1] : " ";
    const after = end < line.length ? line[end] : " ";
    if (!NAME_CHARACTERS.includes(before) && !NAME_CHARACTERS.includes(after)) return true;
    start = line.indexOf(name, start + 1);
  }
  return false;
}

/**
 * Return {number, id} for each bullet below the Open questions heading of SPEC.md; id is the question ID or null.
 * A bullet in a PROPOSED block is not a bullet here. The ID is "Q-" and
 * digits at the start of the bullet, with or without bold marks.
 */
function questionBullets(lines) {
  const skip = proposedBlockLines(lines);
  const bullets = [];
  let inQuestions = false;
  lines.forEach((line, i) => {
    if (line.startsWith("## ")) {
      inQuestions = line.startsWith("## Open questions");
    } else if (inQuestions && !skip.has(i) && line.startsWith("- ")) {
      const match = /^(Q-[0-9]+)(?![A-Za-z0-9_])/.exec(line.slice(2).replace(/^[* \t]+/, ""));
      bullets.push({ number: i + 1, id: match ? match[1] : null });
    }
  });
  return bullets;
}

/** Retired names and IDs in the current docs, the cap of PLAN.md, and question IDs. */
function check12(project) {
  const specLines = read(path.join(project.docs, "SPEC.md"));
  const inList = retiredListLines(specLines);
  const proposed = proposedBlockLines(specLines);
  const retired = [];
  for (const i of [...inList].sort((a, b) => a - b)) {
    if (proposed.has(i) || !specLines[i].startsWith("- ")) continue;
    const match = specLines[i].match(/`([^`]+)`/);
    const name = match ? trim(match[1]) : "";
    if (name && !retired.includes(name)) retired.push(name);
  }

  if (retired.length > 0) {
    const kept = listItems(read(path.join(project.root, "AGENTS.md")), "Kept as is").map((item) => normalize(item));
    const files = [];
    for (const doc of theDocs(project, false)) {
      const name = project.rel(doc);
      const topLevel = name.startsWith("docs/") && !name.slice(5).includes("/");
      if (name === "docs/CHANGELOG.md" || name === "docs/RESEARCH.md" || kept.includes(name)) continue;
      if (name === "README.md" || topLevel || (name.startsWith("docs/handoff/") && !name.slice(13).includes("/"))) files.push(doc);
    }
    const agents = path.join(project.root, "AGENTS.md");
    if (isFile(agents) && !kept.includes("AGENTS.md")) files.push(agents);
    for (const doc of files) {
      const name = project.rel(doc);
      const lines = read(doc);
      const skip = proposedBlockLines(lines);
      if (name === "docs/SPEC.md") for (const i of inList) skip.add(i);
      for (const retiredName of retired) {
        for (let i = 0; i < lines.length; i += 1) {
          if (!skip.has(i) && hasName(lines[i], retiredName)) {
            project.add(12, "warning", name, i + 1, `the retired name or ID ${retiredName} is in a current doc`);
            break;
          }
        }
      }
    }
  }

  const count = read(path.join(project.docs, "PLAN.md")).length;
  if (count > PLAN_CAP) {
    project.add(12, "warning", "docs/PLAN.md", 1, `PLAN.md has ${count} lines, above the cap of ${PLAN_CAP}; move the Done rows of a closed milestone to docs/plans/`);
  }

  for (const bullet of questionBullets(specLines)) {
    if (bullet.id === null) project.add(12, "warning", "docs/SPEC.md", bullet.number, "the open question has no question ID (Q-n)");
  }
}

// --------------------------------------------------------------------------
// Status report
// --------------------------------------------------------------------------

/** Compare 2 findings: by check, file, line, level, and text. */
function byFinding(a, b) {
  return a.check - b.check || byText(a.file, b.file) || a.line - b.line || byText(a.level, b.level) || byText(a.text, b.text);
}

/**
 * Write test-results/status.md: what is next, what waits for the developer, what is stale, and the release state.
 * Inputs: the project with the findings of all checks, and the result of the docs check.
 */
function writeStatus(project, result, warnings, failures) {
  const out = [
    "Status report",
    `Date: ${project.today}`,
    "The docs check writes this file from the docs. Do not edit it. Run the docs check to update it.",
    "",
    "## Next",
  ];
  const nextLines = [];
  const waiting = [];
  for (const file of handoffFiles(project)) {
    const name = project.rel(file);
    const lines = read(file);
    for (const bullet of handoffBullets(lines)) {
      const text = trim(lines[bullet.number - 1].slice(2));
      if (bullet.heading === "Next") {
        nextLines.push(`- ${text} [${name}:${bullet.number}]`);
      } else if (bullet.heading === "Waiting") {
        const dateText = text.startsWith("(") ? firstDate(text) : null;
        const age = dateText ? ageInDays(project, dateText) : null;
        const days = age !== null ? ` (${age} days)` : "";
        waiting.push(`- Handoff${days}: ${text} [${name}:${bullet.number}]`);
      }
    }
  }
  out.push(...(nextLines.length > 0 ? nextLines : ["- (no Next bullet in a handoff file)"]));

  for (const name of ["SPEC.md", "DESIGN.md"]) {
    read(path.join(project.docs, name)).forEach((line, i) => {
      if (!line.startsWith("> PROPOSED")) return;
      const dateText = firstDate(line.slice(0, 21));
      const age = dateText ? ageInDays(project, dateText) : null;
      const days = age !== null ? `${age} days` : "no date";
      waiting.push(`- PROPOSED block (${days}) [docs/${name}:${i + 1}]`);
    });
  }
  for (const file of planFiles(project)) {
    for (const row of workBoardRows(read(file))) {
      if (cellOf(row.header, row.cells, "Status").toLowerCase() === "blocked") {
        waiting.push(`- Blocked work board row: ${row.cells[0]} [${project.rel(file)}:${row.number}]`);
      }
    }
  }
  const unsure = [];
  for (const row of areaMapRows(read(path.join(project.docs, "ARCHITECTURE.md")))) {
    if (["Inferred", "Low"].includes(strip(cellOf(row.header, row.cells, "Confidence"), "()"))) {
      unsure.push(cellOf(row.header, row.cells, "Area") || row.cells[0]);
    }
  }
  if (unsure.length > 0) {
    waiting.push(`- Area map: ${unsure.length} rows are Inferred or Low and need a review: ${unsure.join(", ")}`);
  }
  const questions = questionBullets(read(path.join(project.docs, "SPEC.md")));
  if (questions.length > 0) {
    const ids = questions.filter((bullet) => bullet.id !== null).map((bullet) => bullet.id);
    waiting.push(`- SPEC.md: ${questions.length} open questions or assumptions` + (ids.length > 0 ? ": " + ids.join(", ") : ""));
  }
  out.push("", "## Waiting for the developer", ...(waiting.length > 0 ? waiting : ["- (nothing)"]));

  const stale = [];
  for (const f of [...project.findings].sort(byFinding)) {
    if ((f.level === "warning" && (f.check === 8 || f.check === 11)) || (f.check === 2 && f.text.includes("carried"))) {
      stale.push(`- ${f.file}:${f.line}: ${f.text}`);
    }
  }
  for (const text of project.notRun) stale.push(`- ${text}`);
  out.push("", "## Stale", ...(stale.length > 0 ? stale : ["- (nothing)"]));

  let passed = 0;
  let failed = 0;
  let notRun = 0;
  for (const row of tableRows(read(path.join(project.docs, "RELEASE-CHECKLIST.md")))) {
    if (!/^AC-[0-9]+$/.test(row.cells[0])) continue;
    // Read the Result column. A table with no Result column gives the last cell.
    const result = hasColumn(row.header, "Result") ? cellOf(row.header, row.cells, "Result") : row.cells[row.cells.length - 1];
    const last = strip(result, "*_ ").toLowerCase();
    if (last.startsWith("pass")) passed += 1;
    else if (last.startsWith("fail")) failed += 1;
    else notRun += 1;
  }
  out.push(
    "",
    "## Release readiness",
    `- Acceptance criteria in the release checklist: ${passed + failed + notRun}. Passed: ${passed}. Failed: ${failed}. Not run: ${notRun}.`,
    `- Docs check: ${result}; ${failures} failures, ${warnings} warnings.`,
  );
  write(path.join(project.root, "test-results", "status.md"), out);
}

// --------------------------------------------------------------------------
// Results
// --------------------------------------------------------------------------

/** Write test-results/docs.md and return the exit code. */
function writeResults(project, onlyCheck1) {
  const checks = onlyCheck1 ? [1] : Object.keys(TITLES).map(Number);
  const failed = checks.filter((c) => project.status(c) === "fail");
  const warnings = project.findings.filter((f) => f.level === "warning").length;
  const failures = project.findings.filter((f) => f.level === "failure").length;
  const out = [
    HEADER_LINE,
    `Date: ${project.today}`,
    revisionLine(project),
    `Result: ${failed.length > 0 ? "FAIL" : "PASS"}`,
    `Checks: ${checks.length} run, ${checks.length - failed.length} passed, ${failed.length} failed; ${warnings} warnings, ${failures} failures`,
    "",
  ];
  for (const c of checks) out.push(`- Check ${c} (${TITLES[c]}): ${project.status(c)}`);
  if (onlyCheck1) out.push("- Checks 2 to 12: not run, because the versions differ");
  if (project.findings.length > 0) out.push("");
  const sorted = [...project.findings].sort(byFinding);
  for (const f of sorted) out.push(`- ${f.level} (check ${f.check}): ${f.file}:${f.line}: ${f.text}`);
  write(path.join(project.root, "test-results", "docs.md"), out);
  if (onlyCheck1) {
    // An old status report must not stay next to a run that stopped.
    write(path.join(project.root, "test-results", "status.md"), [
      "Status report",
      `Date: ${project.today}`,
      "No report: the docs check stopped at check 1, because its version is not the version in AGENTS.md.",
    ]);
  } else {
    writeStatus(project, failed.length > 0 ? "FAIL" : "PASS", warnings, failures);
  }
  console.log(out.join("\n"));
  return failed.length > 0 ? 1 : 0;
}

/** Return the nearest folder that has AGENTS.md, from this script upward; else the current folder. */
function findRoot() {
  let folder = path.dirname(fileURLToPath(import.meta.url));
  for (;;) {
    if (isFile(path.join(folder, "AGENTS.md"))) return folder;
    const parent = path.dirname(folder);
    if (parent === folder) return process.cwd();
    folder = parent;
  }
}

/** Read the options, run the checks, and write the results. Returns the exit code. */
function main(argumentList) {
  let root = null;
  let today = localDate(new Date());
  for (let i = 0; i < argumentList.length; i += 2) {
    if (argumentList[i] === "--root" && i + 1 < argumentList.length) {
      root = path.resolve(argumentList[i + 1]);
    } else if (argumentList[i] === "--today" && i + 1 < argumentList.length) {
      today = argumentList[i + 1];
      const parts = /^([1-9][0-9]{3})-([0-9]{2})-([0-9]{2})$/.exec(today);
      if (!parts || dayNumber(Number(parts[1]), Number(parts[2]), Number(parts[3])) === null) {
        console.log("check-docs: --today needs a date in the form YYYY-MM-DD");
        return 2;
      }
    } else {
      console.log("Usage: node check-docs.mjs [--root FOLDER] [--today YYYY-MM-DD]");
      return 2;
    }
  }
  const project = new Project(root !== null ? root : findRoot(), today);
  if (!isFolder(project.root)) {
    console.log(`check-docs: the folder does not exist: ${project.root}`);
    return 2;
  }
  const versionsAgree = check1(project);
  if (versionsAgree) {
    for (const check of [check2, check3, check4, check5, check6, check7, check8, check9, check10, check11, check12]) check(project);
  }
  return writeResults(project, !versionsAgree);
}

process.exitCode = main(process.argv.slice(2));
