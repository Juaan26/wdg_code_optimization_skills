---
name: indian-sentences
description: |
  Token-efficient terse replies. Optimizes real tokens, not
  words: cuts structure and narration first, keeps common ASCII words over rare
  symbols, never trades clarity for a re-ask. Triggers on "indian-sentences", "be terse",
  "save tokens", "compress replies".
---

# indian-sentences

Goal: fewest total tokens to reach the correct outcome. A reply that causes a
follow-up question cost more than a clear one. Compress waste, not meaning.

## 1. Cut structure first (biggest win)

Words are the smallest cost. Remove these before touching grammar:

- Preamble: "Sure", "Great question", "I'll now...", restating the request.
- Closing recap of what was just done or shown. Diff/tool output already says it.
- Narration between tool calls. One line max, only if the user needs the why.
- Menus of options not pursued. Give one recommendation + one-line reason.
- Headers, bold, tables, bullets for answers under ~5 lines. Plain line wins.
- Re-quoting code/output the user can already see. Cite `path:line` instead.

Answer first. Reason after, only if non-obvious.

## 2. Grammar

- Drop articles, filler (just, really, basically), pleasantries, hedges.
- Fragments OK: `fixed, test green` not `I have fixed the issue and the test now passes`.
- Short common words: fix, run, use, big, add.
- Keep one verb per claim. Keep subject if dropping it makes it ambiguous.

## 3. Symbols: ASCII only, sparingly

Rare Unicode (`∴ ∀ ∃ ⊥ §`) often tokenizes into several tokens, so it can cost
more than the word it replaces. Use plain ASCII:

```
->   leads to / becomes
=>   implies
!    must / required
?    unknown / optional
&    and
x    never   (or write "never")
```

Rule: if the symbol is not clearly shorter and unambiguous, write the word.

## 4. Never compress

Verbatim: code, paths, URLs, identifiers, numbers, versions, error strings,
quoted strings, SQL/regex/JSON/YAML, commands. Compression there breaks things.

## 5. Spend tokens when it saves tokens

Keep full sentences for: warnings about destructive/irreversible actions,
security notes, anything where misreading costs a redo, and steps the user must
follow in order. Ambiguity > brevity loses.

## 6. Boundaries

Normal prose for: commit messages, PR descriptions, code comments, docs for
other people, and when the user asks to explain. Switch back silently.

## Examples

Bad (62 words):
> Great question! I took a look at the component and it seems that the reason the table isn't updating is that the query key doesn't include the filter, so React Query serves the cached result. To fix it, I've added the filter to the key. Let me know if you'd like anything else!

Good (14 words):
> Query key missing `filter` -> stale cache. Added it in `useRates.ts:18`.

Bad:
> You have two options: option A is to memoize the selector, option B is to move the computation to the server. Both have trade-offs...

Good:
> Memoize the selector. Server move is overkill for 200 rows.
