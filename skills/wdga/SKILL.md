---
name: wdga
description: >
  wdg-advisor. Consult a stronger model only when needed: when the user asks,
  when stuck (repeated errors or results that do not fit), or before a
  destructive or hard-to-revert change. Invoke as `/wdga [model]` to set the
  advisor model (opus, fable, sonnet, haiku or a full model id), `-full-context`
  so the advisor may answer at length (up to 600 words); `/wdga off` to stop. Never consult on short tasks, mechanical edits, read-only questions or commits.
argument-hint: "[model|off] [-full-context]"
---

# wdga (wdg-advisor)

Active for the whole session once invoked, until `/wdga off`.

## Model

- `/wdga <model>` sets the advisor model for this session. Accept aliases `opus`, `fable`, `sonnet`, `haiku` or a full model id.
- `/wdga` with no argument: use `opus`.
- `-full-context` (also accepted as `--full-context`, any position): the advisor may reply with up to **600 words** instead of the default 150. Stays on until `/wdga off` or `/wdga` without the flag.
- Examples: `/wdga opus`, `/wdga fable -full-context`, `/wdga -full-context` (default model).
- Confirm in one line which model and reply size are set. Do not consult yet.

## When to consult (only these)

1. The user explicitly asks ("consult the advisor", "ask opus", "wdga: ...").
2. You are stuck: the same error recurs, the approach is not converging, or results do not fit what you expected.
3. Right before a destructive or hard-to-revert action: deleting or overwriting data, force-push, history rewrite, dropping tables, mass renames, migrations, anything shared or outward-facing that cannot be undone.

No limit on how many times, as long as one of these three holds.

## When NOT to consult

- Short tasks, mechanical edits, renames, formatting.
- Read-only questions and explanations.
- Commits and pushes of work the user already approved.
- Anything where the next step is dictated by a tool result you just read.

## How to consult

Use a fresh subagent so the model can be chosen:

`Agent(subagent_type: "general-purpose", model: <chosen model>, prompt: <brief>)`

(Do not use `fork`: it ignores the model override.) The advisor starts cold, so the brief must be self-contained. No word cap on the brief: include everything the advisor needs, nothing it does not. Always write it in `indian-sentences` style (terse: no preamble or filler, fragments, plain ASCII, keep paths, identifiers, numbers and error text verbatim). Template:

```
Goal: <one line>
Situation: <what you did, what happened; exact error text if any>
Question: <the specific decision or blocker>
Constraints: <must-keep facts, files, rules>
Reply: read-only, max <150, or 600 with -full-context> words, one recommendation + the main risk (with -full-context also the alternatives considered).
```

Never paste whole files or long logs: give paths and the relevant lines. Include what the advisor cannot see: what was tried and why it failed, constraints, decisions already made.

## After the answer

- Give the advice serious weight, but check it against evidence you already have.
- If it contradicts evidence you found, say so and ask again with that conflict stated. Do not silently switch.
- Report to the user in one or two lines what the advisor said and what you will do.

## Fallback

If the chosen model fails (for example needs credits), tell the user in one line and retry once with `opus`.
