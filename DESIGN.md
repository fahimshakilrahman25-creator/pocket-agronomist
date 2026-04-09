# Design Brief

**Tone:** Refined agricultural technology — professional, trustworthy, precision-driven.

**Aesthetic:** Industrial/utilitarian with showcase intensity. Dark green base reflects farming context; gold accents signal premium brand presence. Kiosk machine is hero element. Minimal radius (0–2px) for precision feel.

## Color Palette

| Token | OKLCH | Hex | Usage |
| --- | --- | --- | --- |
| background (g1) | 0.06 0.025 146 | #071A0E | Deep dark green base, main background |
| card (g2) | 0.11 0.018 146 | #0D2B19 | Slightly lighter green, card surfaces |
| primary (g3) | 0.28 0.08 146 | #1A4D2E | Mid-green, interactive states, borders |
| secondary (g4) | 0.42 0.12 146 | #2D7A4F | Brighter green, secondary accents |
| muted (g5) | 0.35 0.06 146 | #5CB87A | Light green highlights, subtle fills |
| accent (gold) | 0.62 0.19 68 | #D4A843 | Premium gold — badges, CTAs, highlights |
| foreground | 0.91 0.01 146 | #E1F5EE | Pale green, light text on dark |
| border | 0.22 0.04 146 | internal | Subtle green border stroke |

**Dark mode:** Always active. Palette is optimized for dark UI.

## Typography

| Role | Font | Scale | Usage |
| --- | --- | --- | --- |
| Display/Headings | Inter | 24–32px | Card titles, section headers, brand badge |
| Body/UI | Inter | 14–16px | All UI text, buttons, labels, interactive elements |
| Mono/Thermal | JetBrains Mono | 12px | Advisory slips, receipt output, code-like styling |

## Structural Zones

| Zone | Background | Border | Elevation | Notes |
| --- | --- | --- | --- | --- |
| Header | g1 (background) | gold accent | — | Brand badge with MDPI IECAG 2025 award, centered. |
| Left Panel (Kiosk) | g1 with g2 card surfaces | g3 primary | shadow-kiosk-frame | Sticky container. Dark green machine body, gold accents on components (reader, printer, speaker, AI engine). Animated elements: card insert slot, paper feed, speaker waves. |
| Right Panel (Interactive) | g1 background, g2 cards | g3 borders | shadow-machine-part | Card selection, crop selection, diagnostic Q&A, session log. Each section uses g2 card surface with g3 borders. |
| Receipt/Slip Output | g5 muted (light) | g3 border | — | Thermal-style monospace layout. JetBrains Mono, 12px. Columns for data alignment. Gold accent for emphasis. |
| Footer | g1 background | g3 border | — | Session log, clear/reset buttons. Uses muted text. |

## Spacing & Rhythm

- **Grid:** 8px base. Card padding: 16px. Section gaps: 16–24px.
- **Kiosk machine:** Generous internal spacing (24px) to emphasize component isolation.
- **Density:** Right panel uses tighter spacing; kiosk stays spacious and tactile.
- **Borders:** Minimal (0–2px), mostly 1px hard edges for industrial feel.

## Component Patterns

- **Cards:** g2 background, g3 border, 2px shadow-machine-part. Header 24px, content 16px padding.
- **Buttons:** g3/g4 background, gold text or gold border on secondary. 2px radius, full-width on mobile.
- **Forms/Inputs:** g1 background (slightly elevated from base), g3 border, gold ring on focus.
- **Machine Parts:** g2 surface, gold accent strokes/highlights, inset shadows for depth (shadow-kiosk-inset).
- **Badges:** Gold background (accent), g1 text, 12px font, 24px padding.

## Motion & Animation

- **Wave bars (speaker):** wave animation, 0.6s infinite, staggered delays.
- **Card insert:** card-insert 0.8s, translateX from -100%, eases out.
- **Paper feed:** paper-feed 0.4s infinite, translateY 20px.
- **State transitions:** transition-smooth (0.3s cubic-bezier).
- **Pulse/Activity:** pulse 2s on status indicators.

## Constraints

- No rounded corners > 2px (except full circles for status badges).
- No gradients unless explicitly part of component (avoid full-page background gradients).
- Gold used sparingly: badges, CTAs, active states, highlights.
- All text on dark green uses foreground (pale green, 0.91 L) for max readability.
- Monospace font reserved for thermal output; Inter for all UI.

## Signature Detail

**Kiosk machine visualization:** Animated card reader slot with gold trim, visible printer feed mechanism, speaker wave bars animating on voice output, AI engine status indicator pulsing. Machine parts layered with inset shadows and dark green exterior to feel tactile and industrial.
