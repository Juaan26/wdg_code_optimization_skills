# wdg_code_optimization_skills

Claude Code skills focused on cutting token and effort cost without losing correctness.

## Skills

| Skill | Purpose |
|-------|---------|
| [`indian-sentences`](skills/indian-sentences/SKILL.md) | Terse replies that optimize real tokens: cut structure/narration first, ASCII over rare symbols, keep clarity where misreading costs a redo. |
| [`better-code`](skills/better-code/SKILL.md) | Smallest complete change (lite/full/ultra): reuse before writing, no unrequested abstractions, finish every caller and test. |
| [`kpy`](skills/kpy/SKILL.md) | Three rules against common LLM coding mistakes: think before coding, surgical changes, goal-driven execution. |

## Install

Copy a skill folder into `~/.claude/skills/` (user-wide) or `.claude/skills/` (per project).
