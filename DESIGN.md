# Design Brief

## Tone
Utilitarian & technical — brutally functional, minimal decoration. Designed for stressed environments (low light, time pressure, wet hands in darkroom). Lab-notebook aesthetic.

## Context
Mobile-first reference tool for darkroom photography students. High contrast for readability in dim lighting. Students need quick, reliable access to development times.

## Color Palette

| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| **Background** | `0.98 0 0` (near-white) | `0.06 0 0` (near-black) | Maximum contrast in low light |
| **Foreground** | `0.08 0 0` (near-black) | `0.96 0 0` (near-white) | Primary text, extreme contrast |
| **Accent** | `0.65 0.14 67` | `0.72 0.15 68` | Warm sepia — film photography hint, highlights CTAs |
| **Card** | `0.95 0 0` | `0.1 0 0` | Subtle elevation for content sections |
| **Destructive** | `0.55 0.22 25` | `0.65 0.19 22` | Error/warning state, high visibility |

## Typography
- **Display**: General Sans (clean, technical, modern sans-serif)
- **Body**: Inter (crisp, highly readable at small sizes)
- **Mono**: Geist Mono (technical specs, time values in film chart)

## Elevation & Depth
- **Functional shadows only**: `subtle` for card lift, `focus` for interactive states
- **No gradients, no blur effects** — reduces visual noise in technical interface
- **Minimal rounded corners** (`0.25rem`) — sharp edges reinforce precision

## Structural Zones

| Zone | Background | Border | Treatment |
| --- | --- | --- | --- |
| **Header/Nav** | `bg-card` | `border-b border-border` | Solid surface, grounded touch |
| **Content** | `bg-background` | None | Clean canvas |
| **Film Chart** | `bg-card` | `border border-border` | High density, tight grid |
| **Guides Section** | `bg-background` alternating `bg-card` | Subtle border | Card-per-guide, stack layout |
| **External Links** | `bg-accent/5` | `border border-accent` | Warm accent hint, clear CTA |

## Spacing & Rhythm
- **Grid**: 4px base unit (mobile-optimized, thumb-friendly touch targets)
- **Density**: High — show more data per screen in film chart
- **Padding**: Compact: 8–12px for inputs, 16px for sections
- **Margins**: Tight vertical rhythm (16px between sections)

## Component Patterns
- **Form inputs**: Minimal borders, accent focus ring
- **Buttons**: Solid accent color for primary actions; secondary ghost style with muted foreground
- **Tables**: Minimal styling; use color for row alternation (chart rows)
- **Cards**: Light border, subtle shadow; no rounded corners on chart rows

## Motion
- **Transitions**: `0.3s cubic-bezier(0.4, 0, 0.2, 1)` for all interactive states
- **No decorative animations** — functional only (focus states, hover states)

## Differentiation
Lab-notebook aesthetic: technical, unadorned, crafted with intention. Warm sepia accents signal film photography without kitsch. Extreme contrast serves both accessibility and darkroom usability. Designed for function under pressure.

## Signature Detail
Warm sepia accent color (`L 0.65 C 0.14 H 67°`) — subtle nod to film stocks and darkroom nostalgia, applied sparingly to highlights and CTAs. The accent emerges only where it matters most (buttons, focus states), not throughout the interface.

## Dark Mode
Primary theme — designed mobile-first in dark mode for darkroom use. Light mode available but secondary. Both themes maintain AA+ contrast.

## Constraints
- No full-page gradients, no decorative blur
- All buttons and links must have clear focus state (ring shadow)
- Chart must remain scannable in single glance (high contrast, tight density)
- Touch targets minimum 44px on mobile
