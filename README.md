# wdg_code_optimization_skills

Claude Code skills focused on cutting token and effort cost without losing correctness.

## Skills

| Skill | Purpose |
|-------|---------|
| [`indian-sentences`](skills/indian-sentences/SKILL.md) | Terse replies that optimize real tokens: cut structure/narration first, ASCII over rare symbols, keep clarity where misreading costs a redo. |
| [`better-code`](skills/better-code/SKILL.md) | Smallest complete change (lite/full/ultra): reuse before writing, no unrequested abstractions, finish every caller and test. |
| [`kpy`](skills/kpy/SKILL.md) | Three rules against common LLM coding mistakes: think before coding, surgical changes, goal-driven execution. |
| [`lean-screenshots`](skills/lean-screenshots/SKILL.md) | Cut screenshot token cost 80-99%: text snapshots first, small elements at DPR 1, and `shrink.mjs` (sharp) to crop/downscale before Read. Needs `npm install` in the skill folder. |
| [`wdga`](skills/wdga/SKILL.md) | wdg-advisor: consult a stronger model only on request, when stuck, or before a hard-to-revert change. `/wdga [model] [-full-context]` picks the model and the advisor reply length (150 or 600 words), `/wdga off` stops. |
| [`modern-web-guidance`](skills/modern-web-guidance/SKILL.md) | Copy of Chrome's modern web guidance skill. Runs a search CLI via `npx`; needs Node and network on first use. |
| [`chrome-extensions`](skills/chrome-extensions/SKILL.md) | Copy of the companion skill for Chrome extension development. |

## Install

Copy a skill folder into `~/.claude/skills/` (user-wide) or `.claude/skills/` (per project).

## Third-party

`modern-web-guidance` and `chrome-extensions` are copies licensed Apache-2.0 (`modern-web-guidance` adds a freshness check, `LAST_UPDATED.md` and `UPDATE.md`). See [`third_party/modern-web-guidance`](third_party/modern-web-guidance).
