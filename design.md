# Design: AI Job Apply

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: atmospheric
- Shape of the first page: Map / Diagram (draw 0faf0e); the signed-in workspace is an app screen
- Theme: Spore (deal 1/3, seed job-application-email-tool-b2e7), colourway cellar on dark, lab on light
- Axes: dark/roman-serif/warm · posture: committed · modes: light+dark
- Brand kept: the envelope+rocket mark (public/icon.svg), the brand green hue 136, Manrope as the body face

## Tokens
`app/tokens.css` is the source of truth. The roles:
```css
:root {
  --paper: oklch(94% 0.02 85);  --paper-2: oklch(90% 0.022 85);  --paper-3: oklch(86% 0.024 80);
  --ink: oklch(17% 0.015 60);  --ink-2: oklch(28% 0.015 60);  --muted: oklch(45% 0.015 65);  --rule: oklch(78% 0.02 80);
  --accent: oklch(52% 0.14 136);  --accent-ink: oklch(97% 0.01 136);  --focus: oklch(48% 0.16 136);
  --face-display: "Young Serif", Georgia, serif;  --face-body: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --r-card: 14px;  --r-pill: 999px;  --r-input: 0px;  --lift: 0 1px 2px oklch(20% 0.01 60 / 0.05);
}
[data-mode="dark"] {
  --paper: oklch(15% 0.012 60);  --paper-2: oklch(19% 0.014 58);  --paper-3: oklch(24% 0.02 50);
  --ink: oklch(93% 0.022 85);  --ink-2: oklch(84% 0.022 78);  --muted: oklch(67% 0.02 70);  --rule: oklch(31% 0.016 60);
  --accent: oklch(76% 0.13 136);  --accent-ink: oklch(15% 0.012 60);  --focus: oklch(80% 0.12 136);
  --lift: none;
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `app/tokens.css`. Utilities: `bg-paper`, `bg-paper-2`, `bg-paper-3`, `text-ink`, `text-ink-2`, `text-muted`, `border-rule`, `bg-accent`, `text-accent`, `text-accent-ink`, `text-error`, `text-band-sub`, `font-display`, `rounded-card`, `rounded-pill`, `text-title`, `text-section`, `text-display-s`, `lead`.

## Controls
- Primary: `.btn` accent fill, pill, 48px (marketing) or `.btn--sm` 36px with a 44px coarse hit (app)
- Secondary: `.btn--quiet` 1.5px ink-2 inset outline, same radius and height
- Fields: `.field` square, constant 1.5px muted edge, inset focus ring; `.label`, `.help`, `.chip`, `.chip--live`, `.chip--quiet`, `.well`, `.grained`, `.hairline`, `.table`, `.stats` in `app/base.css`
- One filled primary per screen; the workspace's filled primary is Send application

## Motion
- Character: still. State only, in one frame: a chip selects, a row lifts, a pill lightens. No scroll reveals.
- The draft caret is a loader while generating; the toast fades in over `--dur-short`. Under reduced motion everything ends at once.

## Pages
- `/` signed out: hero Settled with the captured compose screen; Pinned run (features); Rows (trust); Steps (ol); ink band close; colophon footer
- `/` signed in: app screen shell (sidebar, topbar, mobile bottom nav); compose, applications table, resume editor, settings
- `/privacy`, `/terms`: long document, serif heads, 65ch measure, ruled sections, words verbatim
- Mode toggle sets `document.documentElement.dataset.mode`, persisted at `ai-job-apply-theme`, read before first paint

## Exports
`app/tokens.css` and `app/base.css` in this project. Tailwind v4 utilities come from the `@theme inline` block in `tokens.css`.
