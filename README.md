# Project Memory

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Persistent project memory and agent handoff for **Antigravity**, **Codex**, **Claude Code**, and any agent compatible with [skills.sh](https://skills.sh).

Small, practical, and zero-lock-in: every project gets one root `AGENTS.md` and seven focused Markdown files inside `docs/` so any AI agent can pick up right where the previous one left off.

## Installation (30-second setup)

### Quickest Install (Any Agent via `skills.sh`)

```bash
npx skills@latest add vnky95/project-memory
```

Or target a specific agent directly:

```bash
npx skills@latest add vnky95/project-memory -a antigravity  # or claude-code, codex, cursor, windsurf, opencode
```

To update later:

```bash
npx skills@latest update project-memory
```

<details>
<summary><strong>Antigravity (Global or Per-Project)</strong></summary>

**Global (all projects):**
```bash
npx skills@latest add vnky95/project-memory -a antigravity -g
```

**Per-project (inside your repo's `.agents/skills/`):**
```bash
npx skills@latest add vnky95/project-memory -a antigravity
```

</details>

<details>
<summary><strong>Claude Code (Plugin Marketplace)</strong></summary>

```bash
claude plugin marketplace add vnky95/project-memory
claude plugin install project-memory@vnky95
```

</details>

<details>
<summary><strong>Codex (Plugin Marketplace)</strong></summary>

```bash
codex plugin marketplace add vnky95/project-memory
codex plugin add project-memory@vnky95
```

Updates automatically at startup.

</details>

<details>
<summary><strong>Gemini CLI</strong></summary>

```bash
gemini skills install https://github.com/vnky95/project-memory.git --path skills
```

Re-run the command to update.

</details>

> [!NOTE]
> Pick **one** install method per agent (either `npx skills@latest add` or a marketplace plugin) so the skill is not loaded twice.

---

## Why This Skill Exists

### #1: Agents Lose Context Between Sessions

**The Problem**: Every new chat starts with a blank context window. You spend the first ten minutes re-explaining the architecture, what just changed, and what needs to happen next.

**The Fix**: [`docs/HANDOFF.md`](./skills/project-memory/templates/HANDOFF.md) acts as a single overwritten current-state snapshot. On entry, the next agent reads it and immediately knows the status, blockers, and exact next steps.

### #2: Switching Agents Breaks Continuity

**The Problem**: You start planning in Antigravity, implement a module in Claude Code, and fix a bug in Codex—but none of them know what the others edited.

**The Fix**: Root [`AGENTS.md`](./skills/project-memory/templates/AGENTS.md) enforces one shared discipline across every agent: read `docs/HANDOFF.md` and `docs/TASKS.md` on entry, check `docs/DECISIONS.md` before reversing technical choices, prepend every edit to `docs/UPDATES.md`, and refresh `docs/HANDOFF.md` before signing off.

### #3: Future Agents Undo Decisions Without Knowing Why

**The Problem**: One agent picks F32 for the KV cache to simplify numerical comparisons. Tomorrow, another agent switches it to F16 without realizing why F32 was chosen—breaking comparisons.

**The Fix**: [`docs/DECISIONS.md`](./skills/project-memory/templates/DECISIONS.md) records Architecture Decision Records (`ADR-NNN`) with the decision, reason, tradeoff, and exact revisit trigger.

### #4: Tasks, Plans, Requirements, and Docs Drift Apart

**The Problem**: Specs live in chat history, plans sit in random scratch files, tasks aren't tracked across sessions, and nobody knows which files changed yesterday.

**The Fix**: Each concern has one clean home inside `docs/`:

```text
your-project/
├── AGENTS.md          # Always-loaded agent rules & pointers to docs/
└── docs/
    ├── PRD.md         # Product goals, scope & acceptance criteria
    ├── PROJECT.md     # End-to-end architecture, tech stack, setup & commands
    ├── PLANS.md       # Active, queued & completed execution plans
    ├── TASKS.md       # Cross-session task tracker (In Progress / Pending / Completed)
    ├── DECISIONS.md   # Architecture decisions (ADRs) preserving reasoning & tradeoffs
    ├── UPDATES.md     # Reverse-chronological log of files edited & why
    └── HANDOFF.md     # Current-state snapshot for the next agent
```

---

## How to Use

Once installed, invoke `/project-memory` or ask your agent naturally.

### 1. Bootstrap a Project

Run once in any repository. Before creating anything, the agent asks **where** to store your docs (default `docs/`) and **which** files you want to include, then creates only what you picked and merges non-destructively into any existing `AGENTS.md`:

> "Use `/project-memory` to initialize project memory for this repo."

### 2. Sync & Handoff After Edits

Run after completing work or before ending a session:

> "Sync `docs/UPDATES.md` and `docs/HANDOFF.md` for the changes we just made."

### 3. Resume in a Fresh Session (or Different Agent)

Start a new chat in Antigravity, Codex, or Claude Code and say:

> "Read `AGENTS.md` and `docs/HANDOFF.md` and continue from where the previous agent left off."

---

## Reference

- **[project-memory](./skills/project-memory/SKILL.md)** *(Model-invoked & user-invocable)*: Initializes, maintains, and resumes persistent project memory (`AGENTS.md` + `docs/`).

| File | Location | Purpose | Update Rule |
| :--- | :--- | :--- | :--- |
| `AGENTS.md` | Project root | Agent rules & pointers to `docs/` | Update when conventions change |
| `HANDOFF.md` | `docs/` | Current status, blockers & next steps | Overwritten snapshot on handoff |
| `TASKS.md` | `docs/` | Cross-session task tracker (`In Progress`, `Pending`, `Completed`) | Update checkboxes as tasks move |
| `DECISIONS.md` | `docs/` | Architecture decisions (`ADR-NNN`), reasons, tradeoffs & revisit rules | Append/update on non-obvious choices |
| `UPDATES.md` | `docs/` | Files edited & brief descriptions | Prepend newest-first after edits |
| `PLANS.md` | `docs/` | Active, queued & next executions | Update as plans progress |
| `PROJECT.md` | `docs/` | End-to-end technical reference | Update when architecture changes |
| `PRD.md` | `docs/` | Product requirements & scope | Update when requirements change |

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines and validation checks (`npm run check-frontmatter`).
