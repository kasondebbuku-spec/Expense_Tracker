# Ledger design system

The frontend is specified as a compact Figma-style system: **Ledger**, a student finance product. Tokens below are the source of truth for color, type, and spacing. Implement in CSS custom properties (`frontend/src/index.css`), not one-off hex values in components.

## Product metaphor

A paper ledger on a dark-wood desk. Warm off-white surfaces, a forest-green navigation rail, and a single gold accent. Display type is editorial; UI type is geometric and quiet.

## Type

| Role | Family | Weight | Notes |
| --- | --- | --- | --- |
| Display | Fraunces | 560–700 | Page titles, stat values |
| UI | DM Sans | 400–700 | Body, labels, nav, tables |

- Page title: 28–36px, tracking −0.02em
- Section title: 22px
- Body: 16px / 1.5
- Meta / eyebrow: 11px, uppercase, 0.14em tracking

## Color tokens

| Token | Light | Use |
| --- | --- | --- |
| `--forest-900` | `#12241C` | Sidebar, auth hero |
| `--forest-500` | `#2D6A4F` | Primary actions, weekly bars |
| `--gold-400` | `#D4AF37` | Brand mark, highlight |
| `--paper-0` | `#F4EFE6` | App background |
| `--paper-1` | `#FFFDF8` | Cards, inputs |
| `--ink-900` | `#14110E` | Primary text |
| `--ink-500` | `#6F675E` | Muted / labels |
| `--status-good` | `#2D6A4F` | On track (< 80%) |
| `--status-warning` | `#C9A227` | Near limit (80–100%) |
| `--status-critical` | `#C0392B` | Over budget |

Category hues (`--series-1` … `--series-8`) stay distinct from status colors so a red Entertainment bar never means “over budget.”

Dark mode remaps paper/ink tokens via `prefers-color-scheme`. Status and category hues stay readable, not fully re-themed.

## Layout

- Sidebar: 248px, forest-900, stacked nav + user block
- Content: max 1120px, 32px page padding
- Cards: 14px radius, 1px paper-2 border, light shadow
- Breakpoint: 820px collapses sidebar into a top bar

## Components (Figma frame list)

1. **App shell** — sidebar + main
2. **Auth split** — forest hero + paper form card
3. **Stat tile** — eyebrow label + Fraunces value
4. **Trend columns** — rounded vertical bars, day labels
5. **Category bars** — horizontal, color-coded
6. **Budget row** — label, figures, track, status line
7. **Expense table** — date, pill, description, amount, actions
8. **Empty / loading** — muted centered copy, no illustration clutter

## Motion

Keep transitions under 200ms. Do not animate layout on first paint. Progress fills may ease width; do not bounce.

## Accessibility

- Sidebar is `nav` with `aria-label="Main"`
- Date chevrons have accessible names
- Color is never the only status signal (dot + label + percent)
- Focus rings use `--forest-100` / `--forest-400`
