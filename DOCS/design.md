# Y2Notion — Design System

This document describes the visual design system used across the Y2Notion application. It's meant as a quick reference when building or reviewing UI — see `app/globals.css` for the actual implementation.

---

## Design philosophy

The visual style is inspired by Notion's own interface: calm, warm off-white surfaces, restrained typography, and minimal use of color. The accent color is a soft coral, referencing YouTube without competing with the otherwise neutral palette.

---

## Colors

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#F7F6F3` | Page background |
| `--color-surface` | `#FFFFFF` | Cards, inputs, raised surfaces |
| `--color-border` | `#E9E8E3` | Borders, dividers |
| `--color-text` | `#2F2F2F` | Primary text |
| `--color-muted` | `#9B9A97` | Secondary text, labels, placeholders |
| `--color-accent` | `#E16F56` | Primary CTA, highlights |
| `--color-accent-hover` | `#C95C44` | Accent hover state |

### Badge colors

| Variant | Background | Text | Border |
|---|---|---|---|
| Neutral | `#F7F6F3` | `#2F2F2F` | `#E9E8E3` |
| Accent | `#FDECEA` | `#993C1D` | `#F0997B` |
| Success | `#EAF3DE` | `#3B6D11` | `#97C459` |

**Rule:** never use plain black or generic gray for text on a colored background — always pull from the same color family (see badge table above).

---

## Typography

**Font:** Inter (sans-serif), loaded via `next/font/google`. Georgia is available as a secondary serif for editorial/long-form content (`.font-serif`).

**Weights:** 400 (regular) and 500 (medium) only. Never bold (700) — it reads heavy against the rest of the system.

| Element | Size | Weight | Line height |
|---|---|---|---|
| H1 | 30px | 500 | 1.2 |
| H2 | 22px | 500 | 1.3 |
| H3 | 18px | 500 | 1.4 |
| Body | 16px | 400 | 1.7 |
| Small / label | 13px | 400 | — |

---

## Spacing & layout

Standard Tailwind spacing scale (4px increments). No custom spacing tokens — use Tailwind's defaults (`p-4`, `gap-2`, `mt-6`, etc.) consistently.

**Border radius:**
- `--border-radius-md` → 8px (default for buttons, inputs, badges)
- `--border-radius-lg` → 12px (cards, containers)

---

## Components

### Buttons

| Class | Style | Use |
|---|---|---|
| `.btn-primary` | Black background, white text | Primary navigation actions (e.g. "Save to Notion") |
| `.btn-accent` | Coral background, white text | Main CTA (e.g. "Summarize") |
| `.btn-ghost` | Transparent, bordered | Secondary/cancel actions |

```tsx
<button className="btn-accent">Summarize</button>
<button className="btn-primary">Save to Notion</button>
<button className="btn-ghost">Cancel</button>
```

### Inputs

```tsx
<input className="input" placeholder="https://youtube.com/watch?v=..." />
```

White surface, light border, focus ring in primary text color (not accent — keeps focus states calm rather than loud).

### Badges

```tsx
<span className="badge-neutral">Notion</span>
<span className="badge-accent">YouTube</span>
<span className="badge-success">Saved</span>
```

### Cards

```tsx
<div className="card">...</div>
```

White surface, `border-app`, `rounded-lg`, `p-5`. Used for the summary preview and dashboard panels.

---

## Markdown content

Rendered summaries use `react-markdown` with Tailwind's `@tailwindcss/typography` plugin (`prose` class), tuned to match the system's restrained type weights:

```tsx
<article className="
  prose prose-neutral max-w-none
  prose-headings:font-medium
  prose-headings:tracking-tight
  prose-p:leading-7
  prose-li:leading-7
">
  <ReactMarkdown>{content}</ReactMarkdown>
</article>
```

---

## Tone & voice

- Sentence case throughout — never Title Case or ALL CAPS
- Plain, direct language ("Save to Notion", not "Synchronize with Notion Workspace")
- Errors are specific and actionable for expected cases ("Daily limit reached"), generic for unexpected ones ("Something went wrong")

---

## File reference

| What | Where |
|---|---|
| CSS tokens & component classes | `app/globals.css` |
| Font loading | `app/layout.tsx` |
| This document | `docs/design-system.md` |