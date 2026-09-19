# DESIGN.md

## Overview
This file defines the visual system for Sahil Sharma's portfolio website. It is intended to be used as the source of truth for AI-driven design generation, layout updates, and consistent styling across pages.

## Brand direction
- Minimal, editorial, premium, and product-minded
- Calm, highly readable layout with strong negative space
- Professional portfolio identity for UX/UI design work
- Blue accent used sparingly to signal focus and action

## Core design tokens

### Color
- Background: `#fafafa`
- Surface: `#ffffff`
- Primary ink: `#17181c`
- Secondary text: `#61636d`
- Muted text: `#747680`
- Border: `#dedfe5`
- Panel: `#f0f1f4`
- Accent blue: `#315df4`
- Accent blue soft: `#315df426`
- Dark surface: `#17181c`
- Dark muted: `#b1b3bf`
- White: `#ffffff`

### Typography
- Font family: `DM Sans`, `Arial`, `sans-serif`
- Headings: 500-600 weight, very tight tracking, editorial cadence
- Body: 400-500 weight, 1.75 line-height
- Type should feel modern, refined, and highly legible

### Type scale
- Hero title: `clamp(5rem, 8.9vw, 8rem)`, letter-spacing `-0.075em`
- Section title: `clamp(2.6rem, 4.5vw, 4rem)`, letter-spacing `-0.06em`
- Card title: `2.1rem`, letter-spacing `-0.05em`
- Intro lead: `1.625rem`, letter-spacing `-0.04em`
- Body: `1rem`, line-height `1.75`
- Caption/meta: `0.75rem`, line-height `1.5`

### Spacing and sizing
- Section spacing: `110px` vertical
- Container width: `calc(100% - 112px)`, max `1280px`
- Border radius: `5px`, `6px`, `12px`, `16px`
- Card padding: `20px - 24px`
- Grid gaps: `20px`, `25px`, `30px`, `72px`, `90px`, `130px`

## Layout system
- Use a wide content column with generous whitespace
- Prefer anchored, structured grids over dense collage layouts
- Top navigation stays sticky with subtle glass blur
- Hero section includes title, short intro, CTA buttons, and metadata
- Case studies should be the primary visual focus of the page
- About/experience blocks use clean two-column structure
- Contact and footer sections use dark surfaces for contrast

## UI patterns

### Buttons
- Primary button: dark background, white text, 6px radius
- Hover: accent blue fill + slight upward motion
- Secondary link: text-only with animated underline

### Cards
- White fill, 1px border, soft shadow, rounded corners
- Clean image block with supporting text and metadata
- Hover state: subtle lift and image scale

### Navigation
- Minimal top-bar links with underline on hover
- Contact CTA as an outlined pill or dark button
- Maintain simple, predictable information hierarchy

### Forms and contact
- Dark final contact section
- Text links and CTA buttons remain minimal and highly readable

## Motion and interaction
- Motion should be subtle and elegant
- Use 200-500ms transitions with ease curves
- Favor hover lift, underline reveals, and image scaling
- Avoid flashy or excessive animation

## Content rules
- Keep language clear, precise, and confident
- Use concise strategic copy that emphasizes craft and outcomes
- Allow the portfolio to feel personal without becoming informal

## Accessibility
- Maintain strong contrast for body text and interactive controls
- Use visible focus states with accent blue outlines
- Keep semantic heading structure and readable spacing
- Ensure touch targets are large enough for mobile devices

## Design rules for AI generation
1. Prioritize whitespace and structure over visual clutter.
2. Keep the palette mostly neutral with a restrained blue accent.
3. Use oversized, precise headlines with tight negative tracking.
4. Maintain a premium, editorial feel without decorative excess.
5. Let case studies and project work remain the visual center of the experience.
6. Keep components consistent across all pages and sections.

## Output expectations
When generating or editing pages for this portfolio:
- preserve the minimal, modern, professional visual language
- keep layouts highly structured and readable
- maintain brand consistency in spacing, type, and card rhythm
- use blue only as a highlight color, not a dominant background color
- avoid introducing competing styles or decorative noise
