# GammaStack Lottery Platform — Interactive Slide Deck

A 10-slide web-based presentation built into this Lovable project. Corporate Trust palette (deep navy, mid blue, ice white). Present mode, keyboard navigation, thumbnail sidebar, and grid overview.

## Visual Direction

- **Palette**: `#0f1b3d` (deep navy bg), `#1e3a5f` (panels), `#3b6fa0` (accent blue), `#e8edf3` (ice white text)
- **Typography**: Sora (headings, bold and confident) + Manrope (body, clean and legible)
- **Mood**: Enterprise / regulated-market credibility. Subtle gradients, generous whitespace, sharp data callouts. No casino kitsch.
- **Motif**: Thin accent rule on the left of each slide + small numbered chip (01–10) top-right for rhythm.

## Slide-by-Slide Outline

```text
01 Cover            Full-bleed navy + jackpot hero image. Title "GammaStack
                    Lottery Platform" / subtitle "Online | Retail | Raffle
                    Systems" / logo bottom-left.
02 Company          4 stat callouts (13+ yrs, 20+ platforms, Global, Regulated)
                    with line icons. No product images.
03 Platform         Two-column: bullets left, simple flow diagram right
   Overview         (User App → Backend → POS/Kiosk) using SVG nodes.
04 Front App        60/40 split. Large frontend screenshot right, 4 short
                    feature labels left (Ticket Purchase, Wallet, Results,
                    Mobile-first).
05 Lottery Formats  2x2 card grid: Draw-based, Instant Win, 50/50 Raffle,
                    Custom. Each card = icon + 1-line description (slot for
                    UI snippet).
06 POS / Retail     Hero POS device image left, headline "Online + Offline
                    unified ecosystem" + 4 bullets right.
07 Backoffice       Large backoffice screenshot dominant, 4 capability chips
                    overlaid (Draw Mgmt, Revenue, Analytics, Fraud).
08 Key Features     5 icon tiles in a clean row/grid. No screenshots.
09 Deployment       Horizontal timeline visual (Week 1 → 4 → 7) + 3 flexibility
                    bullets below.
10 CTA              Centered closing: "Power Your Lottery Ecosystem with
                    GammaStack" + 3 next-step chips (Demo, Requirements, Launch).
```

## App Architecture

- New routes:
  - `/` → landing redirect to `/present/1` (or list of decks if extended later)
  - `/present/$slideId` → main editor/viewer with current slide
- Components:
  - `ScaledSlide` — fixed 1920×1080 canvas, scales to viewport
  - `SlideLayout` — shared frame (accent rule, slide number chip, optional footer)
  - `Thumbnails` — left sidebar strip of all 10 slides
  - `Toolbar` — Present, Grid, Prev/Next, slide counter
  - `GridView` — overview of all 10 slides (`G` shortcut)
  - `PresentMode` — fullscreen API, arrow/space/Esc, hidden cursor on idle
- One file per slide under `src/slides/Slide01Cover.tsx` … `Slide10CTA.tsx` for easy editing.

## Image Handling

You'll upload these — I'll wire them into the right slots:
1. **Logo** → Slides 1, 10 (and small in toolbar)
2. **Jackpot / hero visual** → Slide 1 background
3. **Frontend screenshot(s)** → Slide 4 (and optional snippets in Slide 5)
4. **POS device image** → Slide 6
5. **Backoffice screenshot** → Slide 7

Until uploads land, slots show clean labeled placeholders so layout is final-quality immediately.

## Interactions

- Arrow keys / Space → next-prev
- `F` → fullscreen present mode
- `G` → grid overview
- `Esc` → exit present/grid
- Click thumbnail → jump to slide
- URL reflects current slide for shareable deep links

## Out of Scope (for this first pass)

- Editing slide text in-app (content is in source for now)
- Exporting to PDF/PPTX
- Multi-deck management
- Speaker notes panel (can add later if you want)

After approval I'll scaffold the routes, build the 10 slides with placeholders, and wire up present + grid modes. Drop the images anytime and I'll swap them in.