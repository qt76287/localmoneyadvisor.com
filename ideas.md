# LMA Trust Funnel - Design Brainstorm

<response>
<text>
## Idea 1: "The Broadsheet" — Editorial Journalism Aesthetic

**Design Movement:** Inspired by long-form investigative journalism sites like The Guardian's "Long Reads" or The New York Times feature articles. Clean, typographically rich, and authoritative.

**Core Principles:**
1. Typography-first hierarchy — the story leads, not the chrome.
2. Generous whitespace and a single-column reading flow for the advertorial.
3. Restrained colour palette that signals credibility, not salesmanship.
4. Progressive disclosure — the form reveals itself as a natural "next step" after reading.

**Colour Philosophy:** A near-monochrome base (warm off-white #FAFAF7 background, charcoal #2A2A2A text) with a single accent colour — the LMA red (#D9534F) — used sparingly for links, pull-quotes, and the CTA button. This restraint mirrors broadsheet newspapers and signals trust.

**Layout Paradigm:** Asymmetric two-column on desktop: a wide editorial column (65%) with a narrower, sticky sidebar (35%) housing the lead capture form. On mobile, the form floats as a fixed bottom bar with a "Get Your Free Guide" button that expands into a full-screen modal form.

**Signature Elements:**
1. A thin red rule running beneath the masthead and above the footer, echoing a newspaper's red-top accent.
2. Large drop-cap on the opening paragraph of the advertorial, reinforcing the editorial feel.
3. Pull-quote blocks with a left red border and serif italic type, used for the case studies.

**Interaction Philosophy:** Minimal and purposeful. No flashy animations. Smooth scroll-linked progress bar at the top of the article. Form steps transition with a subtle horizontal slide. Hover states are understated — a colour shift, not a bounce.

**Animation:** Fade-in-up on scroll for article sections (staggered, 100ms delay). The sidebar form gently pulses its border once when the user scrolls past the first CTA in the article, drawing attention without being intrusive.

**Typography System:**
- Headlines: Merriweather Bold (serif) — authoritative, classic.
- Body: Source Sans 3 (sans-serif) — highly readable at long-form lengths.
- Meta/Labels: Source Sans 3 SemiBold, uppercase letter-spacing for "FREE GUIDE", "UPDATED:", etc.
</text>
<probability>0.08</probability>
</response>

<response>
<text>
## Idea 2: "The Advisor's Desk" — Warm Professional Consultancy Aesthetic

**Design Movement:** Inspired by premium financial advisory firms and private wealth management websites. Think warm wood tones, soft lighting, and the feeling of sitting across from a trusted advisor.

**Core Principles:**
1. Warmth over corporate coldness — approachable yet authoritative.
2. Card-based modular sections that feel like documents on a desk.
3. Subtle texture and depth to avoid the "flat template" look.
4. Human-centred imagery — families, homes, handshakes.

**Colour Philosophy:** A warm neutral base (linen #F5F0EB background) paired with a deep navy (#1B2A4A) for headings and primary text. The LMA red (#D9534F) serves as the action colour for buttons and key highlights. A soft gold (#C8A96E) is used as a tertiary accent for icons, dividers, and subtle flourishes, evoking trust and legacy.

**Layout Paradigm:** Full-width hero section with a diagonal clip-path transition into the article body. The article uses a centred single-column layout (max-width 720px) for focused reading, with the lead form appearing as a floating card that slides in from the right after 40% scroll depth, then becomes sticky.

**Signature Elements:**
1. A subtle linen/paper texture overlay on the background, giving the page a tactile, "real document" quality.
2. Icon badges (shield, house, family) rendered in the gold accent colour, used to mark each benefit section.
3. A "trust bar" beneath the hero showing logos/badges (e.g., "As Featured In", Trustpilot stars, number of families helped).

**Interaction Philosophy:** Warm and inviting. Hover effects on cards include a gentle lift (translateY -4px + shadow increase). The multi-step form uses a smooth vertical accordion transition. Completed steps show a green checkmark.

**Animation:** Sections fade in with a slight scale (0.98 → 1.0) on scroll. The floating form card enters with a spring-physics slide. Statistics in the "Sobering Statistics" section count up when they enter the viewport.

**Typography System:**
- Headlines: Playfair Display Bold (serif) — elegant, premium feel.
- Body: Inter Regular (sans-serif) — clean and modern for readability.
- Accents/Labels: Inter SemiBold with wide letter-spacing for category labels and form step indicators.
</text>
<probability>0.06</probability>
</response>

<response>
<text>
## Idea 3: "The Shield" — Modern Protective Minimalism

**Design Movement:** Inspired by modern fintech and insurtech brands (Lemonade, Wealthsimple). Bold, clean, and confidence-inspiring with a focus on clarity and directness.

**Core Principles:**
1. Bold simplicity — every element earns its place.
2. High contrast for maximum readability and accessibility.
3. Geometric shapes and clean lines that evoke structure and protection.
4. Data-forward — statistics and numbers are given visual prominence.

**Colour Philosophy:** A crisp white (#FFFFFF) base with a deep slate (#1E293B) for text and structural elements. The LMA red (#DC2626) is used boldly for the primary CTA and key data points. A cool light grey (#F1F5F9) is used for alternating section backgrounds. No gradients — flat, confident colour blocks.

**Layout Paradigm:** A vertically stacked, full-width section layout. Each major content block (stats, case studies, benefits, form) occupies its own distinct section with alternating white/grey backgrounds. The form lives in its own dedicated section at the bottom, preceded by a bold "Your Next Step" heading. On mobile, sections stack naturally with no layout shifts.

**Signature Elements:**
1. Oversized statistic numbers (e.g., "£40,000+", "280 days") displayed in a bold, large font with a red accent underline, making the data impossible to ignore.
2. A geometric shield motif used as a subtle background pattern in the hero and as an icon throughout.
3. Clean horizontal dividers with a small red diamond at the centre, marking section transitions.

**Interaction Philosophy:** Crisp and immediate. No delays, no ambiguity. Buttons have a sharp colour inversion on hover (red bg → white bg with red border). Form inputs have a clean bottom-border-only style that highlights red on focus.

**Animation:** Minimal and functional. Sections slide up on scroll with a quick ease-out (200ms). Statistics snap into view with a count-up animation. The form's multi-step transition uses a clean left-to-right slide.

**Typography System:**
- Headlines: DM Sans Bold (sans-serif) — geometric, modern, confident.
- Body: DM Sans Regular — consistent family for a unified, clean look.
- Data/Stats: DM Sans ExtraBold at large sizes for impact numbers.
</text>
<probability>0.07</probability>
</response>
