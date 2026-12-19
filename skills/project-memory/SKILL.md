---
name: project-memory
description: >-
  Initializes, maintains, and resumes persistent project memory across AI agents.
  Use when bootstrapping a project's AGENTS.md and memory docs (PRD.md,
  PROJECT.md, PLANS.md, TASKS.md, DECISIONS.md, UPDATES.md, HANDOFF.md), when
  updating active memory docs after code or plan changes, or when onboarding
  onto a project from an existing HANDOFF.md.
---

# Project Memory

Persistent, cross-session project memory anchored at the repository root (`AGENTS.md`) and a configurable docs folder (default `docs/`). Every agent reads the same state on entry and leaves the same state on exit.

## File Layout

- `AGENTS.md` (project root): Always-loaded agent rules, coding conventions, and pointers to `<docs-dir>/`.
- `<docs-dir>/HANDOFF.md`: Overwritten current-state snapshot so the next agent can resume immediately.
- `<docs-dir>/TASKS.md`: Cross-session task tracker (`In Progress`, `Pending`, `Completed`).
- `<docs-dir>/DECISIONS.md`: Architecture Decision Records (`ADR-NNN`) preserving engineering reasoning, tradeoffs, and revisit triggers.
- `<docs-dir>/UPDATES.md`: Reverse-chronological log of files edited and brief descriptions of what changed.
- `<docs-dir>/PLANS.md`: Active, queued, and completed execution plans.
- `<docs-dir>/PROJECT.md`: Complete end-to-end technical reference (architecture, stack, setup, commands, flows).
- `<docs-dir>/PRD.md`: Product Requirements Document (goals, scope, requirements, acceptance criteria).

*(Resolve `<docs-dir>` from root `AGENTS.md`, defaulting to `docs/`.)*

---

## Branch 1: Resume (Starting a Session)

Run this when entering a project that already has `AGENTS.md` or `<docs-dir>/HANDOFF.md`.

1. Read `AGENTS.md` in the project root to locate `<docs-dir>` and see which memory docs this repo uses.
2. Read `<docs-dir>/HANDOFF.md` (if present) to see current status, recent work, blockers, and exact next steps.
3. Read `<docs-dir>/TASKS.md` and `<docs-dir>/PLANS.md` (if present) to see active tasks and execution plans.
4. Read `<docs-dir>/DECISIONS.md` (if present) before changing any architectural, data-format, or design choices so existing reasoning and revisit conditions are respected.
5. Read the top entries of `<docs-dir>/UPDATES.md` (if present), and consult `<docs-dir>/PROJECT.md` and `<docs-dir>/PRD.md` on demand when architectural or requirement details are needed.

**Done when**: You can state the current project status, active task/plan, relevant constraints from `DECISIONS.md`, and immediate next step from observed files before making edits.

---

## Branch 2: Bootstrap (Initializing Project Memory)

Run this when initializing project memory in a repo or adding missing memory docs.

1. **Inspect first**: Check the project root and existing documentation directories (such as `docs/`) to see what already exists.
2. **Ask before creating any files** (skip only if the user already specified both the destination folder and exact file list in their prompt):
   - **Where to create the docs**: Ask which folder path to use (recommend `docs/` as the default, while keeping `AGENTS.md` in the project root).
   - **Which docs they want**: Let the user pick which files to create from:
     - `HANDOFF.md` (session continuation snapshot)
     - `TASKS.md` (cross-session task checklist)
     - `DECISIONS.md` (architecture decisions / ADRs)
     - `UPDATES.md` (reverse-chronological edit log)
     - `PLANS.md` (active & queued execution plans)
     - `PROJECT.md` (end-to-end technical reference)
     - `PRD.md` (product requirements)
     - `AGENTS.md` (root agent instructions)
   - Use an interactive multi-select tool if available (or a concise numbered prompt) and **wait for the user's choices before writing any file**.
3. Create the chosen `<docs-dir>/` folder if it does not exist.
4. Read the starter templates in [`templates/`](templates/) **only for the files the user selected**:
   - [`templates/AGENTS.md`](templates/AGENTS.md)
   - [`templates/PRD.md`](templates/PRD.md)
   - [`templates/PROJECT.md`](templates/PROJECT.md)
   - [`templates/PLANS.md`](templates/PLANS.md)
   - [`templates/TASKS.md`](templates/TASKS.md)
   - [`templates/DECISIONS.md`](templates/DECISIONS.md)
   - [`templates/UPDATES.md`](templates/UPDATES.md)
   - [`templates/HANDOFF.md`](templates/HANDOFF.md)
5. **Non-destructive creation & merge**:
   - Create **only** the missing files the user asked for.
   - Update path references inside `AGENTS.md`, `HANDOFF.md`, `PROJECT.md`, and `UPDATES.md` so they point only to `<docs-dir>/` and the files that actually exist in this repo.
   - If `AGENTS.md` already exists, preserve all existing content and append the `## Project Memory & Handoff` section (tailored to the selected files and `<docs-dir>/`) if not already present.
   - Populate selected docs (`PROJECT.md`, `PRD.md`, `TASKS.md`, `HANDOFF.md`) using facts observed directly in the repository (package manifests, config files, directory tree, existing README/docs). Mark unknown or unverified items as `TBD`.

**Done when**: Only the user's chosen docs exist in `<docs-dir>/`, `AGENTS.md` (if selected) lives in the project root with accurate pointers, and no existing project rules or docs were overwritten.

---

## Branch 3: Sync & Handoff (After Edits or Before Session End)

Run this after completing meaningful file edits, task progress, engineering decisions, or before concluding a work session. Update only the memory files that exist in `<docs-dir>/`:

1. **Prepend to `<docs-dir>/UPDATES.md`**: Add a new entry at the top (below the header) with the date/time, a brief summary of what was done, and the list of files created/edited/deleted.
2. **Update `<docs-dir>/TASKS.md`**: Move completed items to `## Completed` (`- [x]`), update `## In Progress`, and add any newly discovered work under `## Pending`.
3. **Update `<docs-dir>/DECISIONS.md`**: Add an `ADR-NNN` entry (`Status`, `Decision`, `Reason`, `Tradeoff`, `Revisit`) whenever you make or revise a non-obvious engineering choice.
4. **Refresh `<docs-dir>/HANDOFF.md`**: Overwrite the snapshot sections so the next agent sees the exact current state:
   - Last Updated (date/time & agent)
   - Current Status
   - What Was Just Completed
   - Active Blockers / Open Questions
   - Exact Next Steps
   - Key Files to Read First
5. **Update `<docs-dir>/PLANS.md`** if an active plan progressed, completed, or gained new steps.
6. **Update `<docs-dir>/PROJECT.md`** if architecture, dependencies, commands, or end-to-end flows changed.

**Done when**: Every active memory file in `<docs-dir>/` reflects this session's edits, task status, decisions, and exact next steps.
