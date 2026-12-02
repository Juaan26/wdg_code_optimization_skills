---
name: lean-screenshots
description: Use before taking or reading any screenshot or image to verify UI. Prefer text snapshots; when pixels are needed, capture a small element at DPR 1 and shrink it before Read. Cuts image token cost by ~80-99%.
---

# lean-screenshots

Image cost = `ceil(w/28) * ceil(h/28)` tokens (cap 4784 tokens at 2576 px long edge on Claude 4.7+).
Only pixel size matters. PNG vs JPEG vs grayscale change file bytes, not tokens.

## Rules

1. **Not a visual question** (text, labels, presence, enabled/disabled, order, counts, colors)? Do NOT screenshot. Use `locator.ariaSnapshot()`, `innerText()`, `getByRole(...)` assertions, or `getComputedStyle` via `evaluate`.
2. **Visual question** (layout, spacing, overlap, alignment)? `deviceScaleFactor: 1`, viewport <= 1280x800, `locator('<smallest container>').screenshot()` or `clip`. Never `fullPage: true` unless asked.
3. **Any image from elsewhere** (manual PNG, browser tool, 2x/4K): shrink first, then Read the `.small` file, never the original:
   `node <this-skill-dir>/shrink.mjs in.png --max 1024` (add `--crop x,y,w,h`, `--trim`, or `--budget 600`).
4. Target <= ~800 tokens per image. Go above 1024 px long edge only if small text is illegible.
5. Read each image once and record findings as text. A re-check is a new crop of only the changed region, not the whole page.
6. Before/after: diff in code (pixelmatch or sharp) and Read only the diff crop, or compare aria/innerText output.

## shrink.mjs

No setup: the first run installs `sharp` automatically (needs Node and network once).

```
node shrink.mjs <in> [out] [--max 1024] [--budget 800] [--crop x,y,w,h] [--trim] [--gray] [--fmt png|jpeg|webp] [--q 85]
```

Writes `<name>.small.<ext>` next to the input and prints original and new token estimates.
