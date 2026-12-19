---
name: project-memory
description: >-
  Initializes, maintains, and resumes persistent project memory across AI agents.
  Use when bootstrapping a project's AGENTS.md and docs/ (PRD.md, PROJECT.md,
  PLANS.md, TASKS.md, DECISIONS.md, UPDATES.md, HANDOFF.md), when updating
  docs/UPDATES.md, docs/TASKS.md, docs/DECISIONS.md, and docs/HANDOFF.md after
  code or plan changes, or when onboarding onto a project from an existing
  HANDOFF.md.
---

# Project Memory

Persistent, cross-session project memory anchored at the repository root (`AGENTS.md`) and `docs/`. Every agent reads the same state on entry and leaves the same state on exit.

## File Layout

- `AGENTS.md` (project root): Always-loaded agent rules, coding conventions, and pointers to `docs/`.
- `docs/HANDOFF.md`: Overwritten current-state snapshot so the next agent can resume immediately.
- `docs/TASKS.md`: Cross-session task tracker (`In Progress`, `Pending`, `Completed`).
- `docs/DECISIONS.md`: Architecture Decision Records (`ADR-NNN`) preserving engineering reasoning, tradeoffs, and revisit triggers.
- `docs/UPDATES.md`: Reverse-chronological log of files edited and brief descriptions of what changed.
- `docs/PLANS.md`: Active, queued, and completed execution plans.
- `docs/PROJECT.md`: Complete end-to-end technical reference (architecture, stack, setup, commands, flows).
- `docs/PRD.md`: Product Requirements Document (goals, scope, requirements, acceptance criteria).

---

## Branch 1: Resume (Starting a Session)

Run this when entering a project that already has `AGENTS.md` or `docs/HANDOFF.md`.

1. Read `AGENTS.md` in the project root.
2. Read `docs/HANDOFF.md` to see current status, recent work, blockers, and exact next steps.
3. Read `docs/TASKS.md` and `docs/PLANS.md` to see active tasks and execution plans.
4. Read `docs/DECISIONS.md` before changing any architectural, data-format, or design choices so existing reasoning and revisit conditions are respected.
5. Read the top entries of `docs/UPDATES.md`, and consult `docs/PROJECT.md` and `docs/PRD.md` on demand when architectural or requirement details are needed.

**Done when**: You can state the current project status, active task/plan, relevant constraints from `DECISIONS.md`, and immediate next step from observed files before making edits.

---

## Branch 2: Bootstrap (Initializing Project Memory)

Run this when `AGENTS.md` or any of the seven `docs/` files are missing.

1. Inspect the project root and `docs/` directory to see which files already exist.
2. Create `docs/` if it does not exist.
3. Read the starter templates in [`templates/`](templates/) for any missing files:
   - [`templates/AGENTS.md`](templates/AGENTS.md)
   - [`templates/PRD.md`](templates/PRD.md)
   - [`templates/PROJECT.md`](templates/PROJECT.md)
   - [`templates/PLANS.md`](templates/PLANS.md)
   - [`templates/TASKS.md`](templates/TASKS.md)
   - [`templates/DECISIONS.md`](templates/DECISIONS.md)
   - [`templates/UPDATES.md`](templates/UPDATES.md)
   - [`templates/HANDOFF.md`](templates/HANDOFF.md)
4. **Non-destructive merge**:
   - Create only the missing files.
   - If `AGENTS.md` already exists, preserve all existing content and append the `## Project Memory & Handoff` section from `templates/AGENTS.md` if it is not already present.
   - Populate `docs/PROJECT.md`, `docs/PRD.md`, `docs/TASKS.md`, and `docs/HANDOFF.md` using facts observed directly in the repository (package manifests, config files, directory tree, existing README/docs). Mark unknown or unverified items as `TBD`.

**Done when**: `AGENTS.md` exists in the project root, `docs/` contains all seven memory files (`PRD.md`, `PROJECT.md`, `PLANS.md`, `TASKS.md`, `DECISIONS.md`, `UPDATES.md`, `HANDOFF.md`), and no existing project rules or docs were overwritten.

---

## Branch 3: Sync & Handoff (After Edits or Before Session End)

Run this after completing meaningful file edits, task progress, engineering decisions, or before concluding a work session.

1. **Prepend to `docs/UPDATES.md`**: Add a new entry at the top (below the header) with the date/time, a brief summary of what was done, and the list of files created/edited/deleted.
2. **Update `docs/TASKS.md`**: Move completed items to `## Completed` (`- [x]`), update `## In Progress`, and add any newly discovered work under `## Pending`.
3. **Update `docs/DECISIONS.md`**: Add an `ADR-NNN` entry (`Status`, `Decision`, `Reason`, `Tradeoff`, `Revisit`) whenever you make or revise a non-obvious engineering choice.
4. **Refresh `docs/HANDOFF.md`**: Overwrite the snapshot sections so the next agent sees the exact current state:
   - Last Updated (date/time & agent)
   - Current Status
   - What Was Just Completed
   - Active Blockers / Open Questions
   - Exact Next Steps
   - Key Files to Read First
5. **Update `docs/PLANS.md`** if an active plan progressed, completed, or gained new steps.
6. **Update `docs/PROJECT.md`** if architecture, dependencies, commands, or end-to-end flows changed.

**Done when**: `docs/UPDATES.md` reflects every edited file from this session, `docs/TASKS.md` reflects current task status, any new engineering trade-offs are captured in `docs/DECISIONS.md`, and `docs/HANDOFF.md` accurately states where the next agent should start.
