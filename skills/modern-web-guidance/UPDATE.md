# Update procedure

Run when `LAST_UPDATED.md` is more than 2 months old (or missing/unparseable).

1. Clone upstream into a fresh temp dir: `git clone --depth 1 https://github.com/GoogleChrome/modern-web-guidance.git <tmp>`
2. Replace this skill's files with `<tmp>/skills/modern-web-guidance/`, keeping `LAST_UPDATED.md` and `UPDATE.md`.
3. Re-insert the "Freshness check" block (below) in `SKILL.md`, right after the frontmatter.
4. Write today's date (`YYYY-MM-DD`) to `LAST_UPDATED.md`.
5. If offline or the clone fails: skip the update, tell the user in one line, continue with the current copy. Do not touch `LAST_UPDATED.md`.

## Freshness check block

```md
## Freshness check (do first)

Read `LAST_UPDATED.md` (same folder as this file). If its date is more than 2 months before today, follow `UPDATE.md` before continuing. Then proceed with the workflow below.
```
