# Design Brief

## Direction

MediCheck — A calming, minimalist daily medicine reminder with soft wellness accents and thoughtful interaction patterns.

## Tone

Refined minimalism with organic warmth; professional healthcare UI that feels human, not clinical.

## Differentiation

Today's focal card anchors the checklist with soft shadow and mint success states; 30-day history grid provides visual pattern recognition without calendar clutter.

## Color Palette

| Token      | OKLCH            | Role                        |
| ---------- | ---------------- | --------------------------- |
| background | 0.97 0.02 70     | Warm cream base             |
| foreground | 0.25 0.02 70     | Dark charcoal text          |
| card       | 0.99 0.01 80     | Elevated content surface    |
| primary    | 0.55 0.12 165    | Sage blue interaction       |
| accent     | 0.65 0.15 152    | Mint success indicator      |
| muted      | 0.92 0.01 80     | Disabled/secondary state    |

## Typography

- Display: DM Sans — headers, app title, emphasis
- Body: General Sans — form labels, medicine names, body copy
- Scale: app title `text-2xl font-bold`, medicine names `text-lg font-semibold`, descriptions `text-sm text-muted-foreground`

## Elevation & Depth

Card-based surface hierarchy with soft shadows; today's checklist card elevated with `shadow-md`, day tiles flat with `border-b`, no excessive shadowing.

## Structural Zones

| Zone    | Background          | Border               | Notes                        |
| ------- | ------------------- | -------------------- | ---------------------------- |
| Header  | card/muted          | border-b             | App title, nav tabs          |
| Content | background          | —                    | Today checklist or history   |
| History | card/muted/alt      | border-b per tile    | 7-column grid of day tiles   |

## Spacing & Rhythm

12px base radius, 1rem section gaps, 0.5rem micro-spacing between checkbox and label; checklist items spaced 1rem apart for breathing room.

## Component Patterns

- Checkboxes: soft mint stroke, filled on checked, smooth 0.2s transition
- Cards: 12px radius, subtle `shadow-xs` on hover, no aggressive lift
- Medicine labels: `text-foreground` on light, strikethrough + `text-muted-foreground` when checked

## Motion

- Entrance: Staggered fade-in on page load (100ms per item)
- Hover: `transition-smooth` on all interactive elements, checkbox stroke brightens to primary
- Decorative: None (clarity over animation)

## Constraints

- No full-page gradients or decorative overlays
- Maintain WCAG AA+ contrast on all text/interactive elements
- Keep checkbox interaction under 200ms for snappy feedback

## Signature Detail

Mint green checkmark on soft blue checkbox—a gentle visual reward when medicine is marked complete, reinforcing positive habit.


