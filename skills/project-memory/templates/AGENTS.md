# Agent Instructions

## Project Rules
- Follow existing codebase conventions, types, and test patterns.
- Verify changes with the project's build/test commands before claiming completion.

## Project Memory & Handoff

This repository uses structured project memory in `docs/`:

- **`docs/HANDOFF.md`**: Read this first when starting a session to see current status, blockers, and exact next steps.
- **`docs/PLANS.md`**: Active, queued, and completed execution plans.
- **`docs/UPDATES.md`**: Reverse-chronological log of files edited and brief descriptions of changes.
- **`docs/PROJECT.md`**: End-to-end technical architecture, stack, setup, and commands.
- **`docs/PRD.md`**: Product requirements, scope, and acceptance criteria.

### Mandatory Session Discipline
1. **On entry**: Read `docs/HANDOFF.md`, `docs/PLANS.md`, and the top of `docs/UPDATES.md` before making changes.
2. **After meaningful edits or before ending a session**:
   - Prepend an entry to `docs/UPDATES.md` listing edited files and a brief description of what changed.
   - Refresh `docs/HANDOFF.md` so the next agent can resume immediately from where you left off.
   - Update `docs/PLANS.md` and `docs/PROJECT.md` if plans or architecture changed.
