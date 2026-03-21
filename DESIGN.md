# Team Arion Design System: Electric Cyan Redesign

Based on the Stitch "Team Arion Website" and adapted for the Electric Cyan request.

## 1. Color Palette (Hex Values)
- **Background (Base):** `#0A0A0A` (Requested solid dark background)
- **Surface / Elevation 1:** `#131313`
- **Surface / Elevation 2:** `#201F1F`
- **Primary (Electric Cyan):** `#00F5FF`
- **Primary Dim / Hover:** `#00B8D9`
- **Secondary (Accent/Status):** `#E8001A` (Retained Electric Red for critical errors/alerts)
- **Text (High Contrast):** `#F6F6FC`
- **Text (Muted):** `#AAABB0`
- **Borders / Outlines:** `#353534`
- **Ghost Borders:** `#46484D` (at 20% opacity for subtle structural lines)

## 2. Typography
- **Headlines & Display:** `Space Grotesk`
  - Weights: 700 (Bold)
  - Style: All-Caps, Condensed
  - Usage: Hero text, Section Titles (`text-5xl` to `text-7xl` in Tailwind)
- **Body & UI:** `Inter`
  - Weights: 400 (Regular), 500 (Medium)
  - Usage: Paragraphs, Descriptions, Body Text (`text-base`, `text-sm`)
- **Labels & Telemetry Data:** `Inter` or `Space Grotesk`
  - Style: All-caps, increased letter spacing (`tracking-widest`), `text-xs`

## 3. Spacing & Layout Tokens
- **Padding/Margin Scale:** Tailwind's default spacing (`p-4`, `p-8`, `p-12`, `p-24`)
- **Section Spacing:** Generous spacing (`py-24` or `py-32`) to separate major functional blocks.
- **Radius / Corners:** Strict `0px` border radius (`rounded-none`). No soft corners—mimicking machined parts.
- **Depth:** Tonal layering instead of shadows. No dropshadows. Depth is achieved by placing lighter surfaces (`#201F1F`) on top of darker backgrounds (`#0A0A0A`).

## 4. Component Styles
- **Primary Buttons:** Solid Electric Cyan (`#00F5FF`) fill, Black (`#000000`) text. No hover shadows; just a slight brightness increase or 1px white border on hover. `0px` radius.
- **Secondary Buttons / Ghost:** Transparent fill, `1px` border of Electric Cyan (`#00F5FF`) or muted outline. Text is Electric Cyan.
- **Cards:** Background `#131313` or `#201F1F`. No internal divider lines. Sharp corners (`rounded-none`).
- **Input Fields:** Base fill of `#0A0A0A` or `#131313` with a bottom border of outline gray. On focus, the bottom border changes to Electric Cyan.
- **Nav/Header:** Glassmorphism with `backdrop-blur-md` and semi-transparent background (`bg-[#0A0A0A]/80`).

## 5. Breakpoints & Grid System
- **Approach:** Desktop-first, fully responsive down to mobile.
- **Desktop Grid:** 12-column grid (`grid-cols-12`). Intentional asymmetry (e.g., placing text heavily on the left and imagery bleeding off the right).
- **Breakpoints (Tailwind Defaults):**
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px
  - `2xl`: 1536px
