# PORTFOLIO PREMIUM (AETHER) — COMPLETE PRODUCT & UX SPECIFICATION

> **Codename**: Project Aether
> **Status**: Specification (Ready for Implementation)
> **Version**: 1.0
> **Date**: 2026-07-30

---

## TABLE OF CONTENTS

1. [Design Tokens](#1-design-tokens)
2. [Loading Experience](#2-loading-experience)
3. [Navigation](#3-navigation)
4. [Hero](#4-hero)
5. [About](#5-about)
6. [Experience](#6-experience)
7. [Skills](#7-skills)
8. [Projects](#8-projects)
9. [Education](#9-education)
10. [Certifications](#10-certifications)
11. [Contact](#11-contact)
12. [Footer](#12-footer)
13. [Component Library](#13-component-library)
14. [Animation System](#14-animation-system)
15. [Interaction Specification](#15-interaction-specification)
16. [Responsive Specification](#16-responsive-specification)
17. [User Journey](#17-user-journey)
18. [Implementation Phases](#18-implementation-phases)
19. [Appendix](#19-appendix)

---

## 1. DESIGN TOKENS

### 1.1 Color System

```css
/* Background hierarchy */
--bg-deep:       #07080d
--bg-surface:    #0c0e16
--bg-card:       #11131f
--bg-elevated:   #161a28
--bg-nav:        rgba(7,8,13,0.72)
--bg-overlay:    rgba(0,0,0,0.6)

/* Border */
--border-subtle: rgba(255,255,255,0.06)
--border-base:   rgba(255,255,255,0.10)
--border-strong: rgba(255,255,255,0.16)
--border-accent: rgba(34,211,238,0.25)

/* Accents */
--accent-cyan:   #22d3ee
--accent-violet: #8b5cf6
--accent-teal:   #2dd4bf
--accent-amber:  #f59e0b
--accent-rose:   #f43f5e

/* Text */
--text-primary:   #eef2f8
--text-secondary: #98a5b8
--text-tertiary:  #6a7790
--text-inverse:   #07080d
--text-link:      #22d3ee
--text-link-hover:#67e8f9

/* Interactive state overlays */
--state-hover:    rgba(255,255,255,0.05)
--state-active:   rgba(255,255,255,0.10)
--state-focus:    rgba(34,211,238,0.25)

/* Gradients */
--gradient-primary: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet), var(--accent-teal))
--gradient-hero:    linear-gradient(160deg, rgba(34,211,238,0.08), rgba(139,92,246,0.05), transparent 60%)
--gradient-card:    linear-gradient(160deg, var(--bg-card), var(--bg-surface))
```

### 1.2 Typography Scale

```css
--font-display: 'Space Grotesk', system-ui, sans-serif
--font-body:    'Inter', system-ui, sans-serif
--font-mono:    'JetBrains Mono', ui-monospace, monospace

--text-xs:      0.6875rem  (11px) — Footnotes, labels
--text-sm:      0.8125rem  (13px) — Meta, captions, badges
--text-base:    0.9375rem  (15px) — Body copy
--text-md:      1.0625rem  (17px) — Large body, lede
--text-lg:      1.25rem    (20px) — Section subheadings
--text-xl:      1.5rem     (24px) — Card titles, role titles
--text-2xl:     2rem       (32px) — Section headings
--text-3xl:     2.75rem    (44px) — Hero display
--text-4xl:     clamp(2.5rem, 5vw, 4rem) — Hero headline

--leading-none:   1
--leading-tight:  1.1
--leading-snug:   1.3
--leading-base:   1.6
--leading-loose:  1.8

--tracking-tight: -0.02em
--tracking-base:  0
--tracking-wide:  0.04em
--tracking-wider: 0.08em
```

### 1.3 Spacing Scale

```
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px
--space-5:  20px
--space-6:  24px
--space-8:  32px
--space-10: 40px
--space-12: 48px
--space-14: 56px
--space-16: 64px
--space-20: 80px
--space-24: 96px
--space-32: 128px
```

### 1.4 Grid

```css
--grid-columns: 12
--grid-gap:     var(--space-6) / 24px
--max-width:    1200px
--container-padding: var(--space-6) / 24px
```

### 1.5 Border Radius

```css
--radius-none: 0
--radius-sm:   6px
--radius-md:   10px
--radius-lg:   14px
--radius-xl:   18px
--radius-full: 9999px
```

### 1.6 Elevation & Shadows

```css
--shadow-sm:    0 1px 2px rgba(0,0,0,0.3)
--shadow-md:    0 4px 12px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.03)
--shadow-lg:    0 12px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.04)
--shadow-xl:    0 24px 64px rgba(0,0,0,0.4)
--shadow-glow:  0 0 20px rgba(34,211,238,0.12), 0 0 60px rgba(34,211,238,0.05)
```

### 1.7 Blur & Glass

```css
--blur-sm:      blur(8px)
--blur-md:      blur(16px)
--blur-lg:      blur(24px)
--glass-bg:     rgba(7,8,13,0.6)
--glass-border: rgba(255,255,255,0.06)
```

### 1.8 Motion Tokens

```css
/* Durations */
--duration-instant: 0ms
--duration-fast:    100ms
--duration-base:    200ms
--duration-slow:    400ms
--duration-reveal:  600ms
--duration-ambient: 3s

/* Easings */
--ease-out:     cubic-bezier(0.22, 1, 0.36, 1)
--ease-in:      cubic-bezier(0.36, 0, 0.64, 1)
--ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1)
--ease-standard:cubic-bezier(0.4, 0, 0.2, 1)
--ease-linear:  linear
```

### 1.9 Breakpoints

```css
--bp-mobile:  0 — 639px
--bp-tablet:  640px — 1023px
--bp-desktop: 1024px — 1439px
--bp-wide:    1440px+
```

### 1.10 Z-Index Layers

```css
--z-base:      0       /* All content */
--z-decorative:1       /* Background orbs, gradients */
--z-overlay:   10      /* Section overlays, dividers */
--z-dropdown:  50      /* Dropdown menus */
--z-nav:       100     /* Navigation */
--z-modal:     200     /* Mobile menu, modals */
--z-toast:     300     /* Notifications */
```

### 1.11 Opacity Scale

```css
--opacity-0:    0
--opacity-5:    0.05
--opacity-10:   0.10
--opacity-20:   0.20
--opacity-30:   0.30
--opacity-50:   0.50
--opacity-70:   0.70
--opacity-90:   0.90
--opacity-100:  1
```

---

## 2. LOADING EXPERIENCE

### 2.1 Purpose

A brief, elegant brand moment before content appears. Not a "please wait" screen.

### 2.2 Behavior

**Phase A — Preload (0–200ms)**
- Background `--bg-deep` appears immediately
- RK gradient mark (36px × 36px) centered, fades in over 300ms
- Thin progress bar (2px height, 160px width) with `--gradient-primary`

**Phase B — Load (200ms–1.2s)**
- Progress bar animates 0% → 100% over ~800ms, `--ease-out`
- RK mark subtly pulses (opacity 0.95 → 1.0)
- No text, no percentage, no cycling messages

**Completion**
- RK mark scales up 1.05× and fades out over 200ms
- Content fades in with staggered hero entrance
- Total experience: 1.0–1.5s

### 2.3 Edge Cases

- **Repeat visit**: Skip loading entirely via `sessionStorage` flag `seen_intro`
- **No JS**: `.no-js` class hides loader, shows content directly
- **Slow network**: Content appears when DOM is ready regardless of loader state
- **bfcache restore**: `window.onpageshow` detects and skips loading

---

## 3. NAVIGATION

### 3.1 Structure

**Desktop (≥1024px)**
- Fixed top bar, 64px height (68px with border)
- Background: `--glass-bg` + `backdrop-filter: blur(16px)`
- Bottom border: `1px solid var(--border-base)`

**Left side**: 32px RK gradient mark + "Rama Krishna Ketha"

**Right side**: 6 links (About, Projects, Experience, Skills, Certs, Contact) + gradient "Let's Talk →" pill CTA

### 3.2 States

| State | Background | Text Color | Indicator |
|---|---|---|---|
| Default | Transparent | `--text-secondary` | None |
| Hover | `--state-hover` | `--text-primary` | None |
| Active/Current | Transparent | `--text-primary` | 2px underline, `--accent-cyan` |
| Focus-visible | — | — | 2px cyan outline + 2px offset |

### 3.3 Mobile (≤767px)

- Fixed top bar, 56px height
- Hamburger button (40×40, border, CSS-only hamburger → X animation)
- Open menu: full-width, stacked links, `--bg-deep` + `blur-lg`, close on link click / Escape / outside click
- `aria-expanded` syncs with open state

### 3.4 Tablet (768–1023px)

- Same as desktop but CTA becomes a text link instead of button

### 3.5 Scroll Behavior

- Transparent on load → gains glass background on first scroll past hero (300ms transition)
- Active nav section tracked via IntersectionObserver (`-45% 0px -50% 0px` rootMargin)
- Scroll progress bar: 3px thin bar at very top of page, `--gradient-primary`, passive scroll listener

### 3.6 Accessibility

- `<nav aria-label="Primary navigation">`
- `aria-current="true"` on active link
- Mobile toggle: `aria-label`, `aria-expanded`, focus trap
- Escape closes mobile menu, returns focus to toggle

---

## 4. HERO

### 4.1 Layout (Desktop)

Full-viewport height, 12-column grid. Left (7 cols): content. Right (5 cols): bento stats widget.

**Status badge**: Animated green dot + "Available for opportunities"
**Headline**: "Rama Krishna" (bold) / "Ketha" (gradient text)
**Role**: "VLSI Physical Design · Top 1% AI Evaluator · Open Source Builder"
**Lede**: One sentence capturing the dual-expertise
**CTAs**: "Let's Connect →" (gradient primary) + "GitHub ⌥" (ghost outline)

### 4.2 Bento Widget (Right)

2×2 grid of live stats:

| Top 1% AI Evaluator — Deccan AI | 5 Open Source Projects Shipped |
|---|---|
| 49+ SDC Validation Checks | 13+ Certifications Earned |

Each: `--bg-card`, `--radius-lg`, gradient stat number, hover lift effect.

### 4.3 Background

- Soft `--gradient-hero` atmospheric overlay (pure CSS, no canvas)
- Single decorative gradient orb (positioned, `blur(120px)`, opacity 0.06)
- Orbs shift slowly via CSS animation (20s cycle). Static at reduced motion.

### 4.4 Scroll Cue

Bottom center: thin line (24px × 2px, `--accent-cyan`, `opacity: 0.5`) that pulses in/out on a 2s loop. Hidden on mobile.

### 4.5 Entrance Sequence

| Element | Delay | Duration |
|---|---|---|
| Status badge | 100ms | 600ms |
| Headline | 200ms | 600ms |
| Role | 300ms | 500ms |
| Lede | 400ms | 500ms |
| CTAs | 500ms | 500ms (spring) |
| Bento cards | 500/550/600/650ms | 500ms each |
| Scroll cue | 700ms | 400ms |

### 4.6 Responsive

- **Tablet**: Single column, bento below, smaller headline
- **Mobile**: No bento, condensed lede (or hidden), `--text-3xl` headline

### 4.7 Accessibility

- All background elements `aria-hidden="true"`
- Headline is actual `<h1>` text
- Skip link jumps to `#about`

---

## 5. ABOUT

### 5.1 Layout (Desktop)

Container → 2-column grid (6/6), 80px gap.

**Left column**: Prose (4 paragraphs)
1. VLSI identity — role, tools, scope
2. AI evaluation identity — Top 1%, Deccan AI, LLM eval
3. Open source work — VLSI Hub, EDA tooling
4. Writing — Medium "From RTL to Reality" series

**Below prose**: 5 social icon links (40×40, border, hover to accent-cyan)

**Right column**: 3 skill groups
- VLSI / Hardware (9 skills as pills)
- AI / ML (5 skills as pills)
- Dev / Tools (6 skills as pills)

### 5.2 Skill Pills

```css
--radius-full, background: rgba(255,255,255,0.04),
border: 1px solid var(--border-subtle),
--text-xs (11px), --text-secondary,
padding: 4px 12px
```
Hover: `border-color: var(--accent-cyan)`, `color: var(--accent-cyan)`

### 5.3 Animations

Section header → prose (staggered 100ms) → social icons (staggered 100ms) → skill groups (staggered 100ms). IntersectionObserver, threshold 0.15, single-fire.

### 5.4 Responsive

| Breakpoint | Layout |
|---|---|
| ≥1024px | 2-column, 80px gap |
| 640–1023px | 2-column, 40px gap |
| ≤639px | Single column |

---

## 6. EXPERIENCE

### 6.1 Layout (Desktop)

Section title → 5 stacked timeline cards, `--space-6` gap.

Each card: `--bg-card`, `--radius-lg`, `--shadow-sm`, `padding: var(--space-8)`, left accent bar (3px solid, color per company).

**Card internal layout**:
```
[Date] top-right (mono, xs, tertiary)
[Company Name] (display, xl, semibold)
[Role] (body, sm, secondary)
• Bullet points (sm, secondary, arrow marker)
```

### 6.2 Left Accent Bar Colors

| Card | Company | Color |
|---|---|---|
| 1 | Turing | `--accent-cyan` |
| 2 | Deccan AI | `--accent-violet` |
| 3 | TELUS Digital | `--accent-teal` |
| 4 | DPIIND | `--accent-amber` |
| 5 | NVIDIA | `--accent-rose` |

### 6.3 Hover State

`translateY(-3px)`, `--shadow-sm → --shadow-md`, `--border-base → --border-strong`, 250ms `--ease-out`.

### 6.4 Scroll Animation

Section header → cards fade up with 150ms stagger between cards. Each card animates as a single unit.

### 6.5 Responsive

| Breakpoint | Layout |
|---|---|
| ≥640px | Full cards with left accent bar |
| ≤639px | Reduced padding (20px), smaller company font, date moves below name |

### 6.6 Accessibility

- Each card = `<article>` with `aria-labelledby` on company name
- Company = `<h3>`
- Bullets = `<ul>` + `<li>`

---

## 7. SKILLS

### 7.1 Layout (Desktop)

3-column grid, `--space-6` gap. Each group: `--bg-card`, `--radius-lg`, `padding: var(--space-8)`.

Three groups:
1. **VLSI / Hardware**: 9 skills with context indicators
2. **AI / ML**: 5 skills with context indicators
3. **Dev / Tools**: 6 skills with context indicators

### 7.2 Context Indicator System

Each skill shows name + experience + level:

```
Physical Design        ▸ 3 yrs · Proficient
LLM Evaluation         ▸ 1 yr  · Expert
React                  ▸ 1 yr  · Proficient
```

**Levels**: Expert (can teach/author), Proficient (production-quality independently), Working Knowledge (can complete with reference)

### 7.3 Responsive

| Breakpoint | Layout |
|---|---|
| ≥1024px | 3-column |
| 640–1023px | 2-column |
| ≤639px | Single column |

### 7.4 Accessibility

- Each group = `<section>`, title = `<h3>`
- Skills are plain `<div>` elements (not interactive)
- Context indicator uses `aria-hidden` separator

---

## 8. PROJECTS

### 8.1 Layout (Desktop)

**Featured project** (VLSI Hub): Full-width, horizontal layout (image 52% + content 48%), `--gradient-card` background.

**Remaining projects**: 2-column grid, equal-height cards.

### 8.2 Card Structure

```
[Thumbnail 16:9] — img or gradient placeholder
[Project Title] — h3, --text-xl, display, semibold
[Description] — p, --text-sm, 3-line clamp
[Tech Tags] — pill badges, violet accent
[Links] — "Live ↗" (cyan) + "Code ↗" (tertiary)
```

### 8.3 Project Data (Complete)

| # | Title | Type | Tags | Live URL | Code URL | Image |
|---|---|---|---|---|---|---|
| 1 | VLSI Hub | Open Source EDA Platform | React 18, Vite, Recharts, Vercel | ✓ | ✓ | ✓ |
| 2 | SDC Tools | Open Source Dev Tool | Python, Streamlit, SDC | ✓ | ✓ | ✓ |
| 3 | Private AI Doc Asst | AI · Local LLM | Python, Mistral-7B, ChromaDB, Streamlit | — | ✓ | ✓ |
| 4 | Bilingual Dataset | AI · Dataset | Data Annotation, Multilingual AI, JSON | — | ✓ | ✓ |
| 5 | RTL to Reality Series | Writing | Medium, Technical Writing | ✓ | — | ✓ |
| 6 | TalentScout AI | AI · Talent Matching | Python, Streamlit, NLP, Scikit-learn | ✓ | ✓ | ✓ |
| 7 | AI Research Agent | AI · Automation | Google Apps Script, Gemini API, JS | — | ✓ | ✓ |
| 8 | TAAFT Automation | Automation | Google Apps Script, Sheets | — | Internal | ✓ |
| 9 | Local RAG Chatbot | AI · Local LLM | Python, llama-cpp, ChromaDB, ST | — | ✓ | ✓ |

### 8.4 No-Image Fallback

Gradient placeholder (16/9 ratio), centered monogram or emoji in `--text-2xl`, `--text-tertiary`.

### 8.5 Hover State

`translateY(-4px)`, `--shadow-sm → --shadow-lg`, `--border-base → --border-strong`, 300ms `--ease-out`.

### 8.6 Responsive

| Breakpoint | Layout |
|---|---|
| ≥1024px | Featured horizontal + 2-column grid |
| 768–1023px | Featured vertical + 2-column grid |
| ≤767px | All cards single column |

### 8.7 Accessibility

- Each card = `<article>` with `aria-labelledby` on title
- Links are actual `<a>` tags, not clickable divs
- External links: `target="_blank" rel="noopener noreferrer"` with hidden "opens in new tab" span

---

## 9. EDUCATION

### 9.1 Layout

2-column grid, `--space-6` gap.

**Card 1**:
- B.Tech — Electronics & Communications Engineering
- Swarnandhra College of Engineering & Technology
- Nov 2020 – Mar 2023

**Card 2**:
- Diploma — Electrical, Electronics & Communications Engineering
- Smt. B. Seetha Polytechnic College — Sri Vishnu Educational Society
- 2014 – 2019

### 9.2 Structure

```
┌─────────────────────────────────┐
│  Degree (--text-xl, display)    │
│  Field (--text-sm, secondary)   │
│                                 │
│  Institution (--text-sm, sec.)  │
│                                 │
│  Years (--text-xs, mono, tert.) │
└─────────────────────────────────┘
```

### 9.3 Responsive

| Breakpoint | Layout |
|---|---|
| ≥640px | 2-column |
| ≤639px | Single column |

### 9.4 Accessibility

- Each card = `<article>`, degree = `<h3>`

---

## 10. CERTIFICATIONS

### 10.1 Layout

Auto-fill grid: `grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))`, `gap: var(--space-4)`.

### 10.2 Card Structure

```
┌─────────────────────────────────┐
│ [logo 40×40] │ Issuer (mono xs) │
│               │ Name (sm, medium)│
│               │ Date (xs, mono)  │
└─────────────────────────────────┘
```

- Logo: `--radius-sm`, `object-fit: contain`. Fallback: colored dot + emoji.
- Hover: `translateY(-2px)` + `border-color` shift

### 10.3 Complete Certification List

| Issuer | Credential | Date | Logo | Verification ID |
|---|---|---|---|---|
| Deccan AI Experts | Certificate of Excellence + Top 1% Performer | Mar 2026 | ✓ | — |
| Anthropic | AI Fluency Framework & Foundations | Mar 2026 | ✓ | pywi5y4krqmr |
| Anthropic | Claude 101 | Mar 2026 | ✓ | x5bxeytpt33j |
| Google Cloud | Introduction to Responsible AI | Jan 2026 | ✓ | — |
| Google Cloud | Introduction to Vertex AI Studio | Jan 2026 | ✓ | — |
| Soul AI | AI Evaluation — LLM Prompt & Response Analysis | Jul 2025 | ✓ | — |
| Soul AI | Prompting 101 | Jul 2025 | ✓ | — |
| Efforts Consulting | Lean Six Sigma Yellow Belt | Oct 2022 | ✗ | LSSYB-10/7771 |
| HCL GUVI | Python | Mar 2022 | ✗ | — |
| Simplilearn | Programming with Python 3.X | Mar 2022 | ✗ | — |
| OpenAI | AI Foundations | Jun 2026 | ✓ | — |
| BitDegree | WordPress | May 2022 | ✗ | — |
| learnmall.in | Microsoft Excel Masterclass | Mar 2022 | ✗ | — |
| HCL GUVI | Basics of Internet | Mar 2022 | ✗ | — |

### 10.4 Responsive

Auto-fill grid handles all breakpoints naturally. Single column at ≤639px.

---

## 11. CONTACT

### 11.1 Layout (Desktop)

Full-width CTA box: `--gradient-card`, `border: 1px solid var(--border-base)`, `--radius-xl`, `padding: var(--space-20) var(--space-12)`, centered text.

**Title**: "Let's build something precise."
**Description**: "Open to VLSI design roles, AI evaluation opportunities, and open source EDA collaborations. Based in India, available globally."
**Buttons**: Row of contact methods — Email (gradient primary), GitHub, LinkedIn, Medium, Portfolio (ghost outline)

### 11.2 Form (Optional)

If implemented (Formspree or similar):
- Name (text), Email (email), Message (textarea 4 lines)
- Each with `<label>`, `aria-required`, `aria-live` for status
- Send button matches primary CTA style

**If no backend**: Display email prominently with a "Copy" button instead.

### 11.3 Button Specifications

| Variant | Background | Border | Text | Hover |
|---|---|---|---|---|
| Primary (Email) | `--gradient-primary` | none | `--text-inverse` | `translateY(-2px)` + shadow |
| Ghost (others) | transparent | `1px solid var(--border-strong)` | `--text-secondary` | cyan border + color |

### 11.4 Responsive

| Breakpoint | Layout |
|---|---|
| ≥768px | Full-width, buttons in a row |
| ≤767px | Reduced padding, buttons wrap |
| ≤639px | All buttons full-width, stacked |

---

## 12. FOOTER

### 12.1 Layout

```
┌──────────────────────────────────────────────────────────┐
│ [RK mark] Rama Krishna Ketha      About · Projects · Exp │
│                                   Skills · Certs · Cont  │
│                                                          │
│ VLSI · AI · OPEN SOURCE                                 │
│                                                          │
│ © 2026 Rama Krishna Ketha. Palacole, Andhra Pradesh, IN │
└──────────────────────────────────────────────────────────┘
```

- `border-top: 1px solid var(--border-subtle)`
- `padding: var(--space-12)` top and bottom
- Nav links are actual `<a href="#section-id">` tags

---

## 13. COMPONENT LIBRARY

### 13.1 Button

| Property | Primary | Ghost | Link |
|---|---|---|---|
| Background | `--gradient-primary` | `transparent` | `transparent` |
| Border | `none` | `1px solid var(--border-strong)` | `none` |
| Text | `--text-inverse`, semibold | `--text-secondary`, medium | `--accent-cyan`, medium |
| Size | `--text-sm`, 12px 24px pad | `--text-sm`, 12px 24px pad | `--text-sm` |
| Radius | `--radius-md` | `--radius-md` | 0 |
| Hover | `translateY(-2px)`, shadow | cyan border + color | underline |
| Active | `scale(0.98)` | `scale(0.98)` | `opacity: 0.8` |
| Disabled | `opacity: 0.4`, no-pointer | same | same |

### 13.2 Card

| Property | Default | Featured | Compact |
|---|---|---|---|
| Background | `--bg-card` | `--gradient-card` | `--bg-card` |
| Border | `1px solid --border-base` | `1px solid --border-strong` | `1px solid --border-base` |
| Radius | `--radius-lg` | `--radius-lg` | `--radius-md` |
| Padding | `--space-8` | `--space-10` | `--space-5` |
| Shadow | `--shadow-sm` | `--shadow-md` | `none` |
| Hover | `translateY(-3px)` + `--shadow-md` | `translateY(-4px)` + `--shadow-lg` | none |

### 13.3 Badge / Pill

| Variant | Category | Background | Border | Text |
|---|---|---|---|---|
| Cyan | VLSI/Hardware | `rgba(34,211,238,0.08)` | `rgba(34,211,238,0.2)` | `--accent-cyan` |
| Violet | AI/ML | `rgba(139,92,246,0.08)` | `rgba(139,92,246,0.2)` | `--accent-violet` |
| Teal | Open Source | `rgba(45,212,191,0.08)` | `rgba(45,212,191,0.2)` | `--accent-teal` |
| Amber | Achievement | `rgba(245,158,11,0.08)` | `rgba(245,158,11,0.2)` | `--accent-amber` |

### 13.4 Stat Block

| Element | Style |
|---|---|
| Number | `--text-2xl`, `--font-display`, `--font-weight-bold`, `--gradient-primary` text |
| Label | `--text-xs`, `--text-tertiary` |
| Container | Card default, centered alignment |

### 13.5 Section Header

```html
<span class="eyebrow">  <!-- --text-xs, mono, uppercase, accent-cyan, tracking-wider -->
<h2 class="section-title">  <!-- --text-2xl, display, bold, primary -->
<p class="section-desc">    <!-- --text-base, secondary, max-width 620px (optional) -->
```

Spacing: Eyebrow → Title: 8px. Title → Description: 12px. Header → Content: 48px.

### 13.6 Social Link

40px × 40px, `border: 1px solid var(--border-base)`, `--radius-md`, `--text-secondary`. Hover: cyan border + text + `--state-hover` background.

---

## 14. ANIMATION SYSTEM

### 14.1 Page Load Sequence

| Element | Animation | Delay | Duration | Easing |
|---|---|---|---|---|
| Loading screen | Fade out | 0ms (after load) | 200ms | `--ease-out` |
| Content container | Fade in | 0ms | 400ms | `--ease-out` |
| Status badge | fadeUp 12px | 100ms | 600ms | `--ease-out` |
| Headline h1 | fadeUp 20px | 200ms | 600ms | `--ease-out` |
| Role line | fadeUp 12px | 300ms | 500ms | `--ease-out` |
| Lede | fadeUp 12px | 400ms | 500ms | `--ease-out` |
| CTAs | fadeUp + spring | 500ms | 500ms | `--ease-spring` |
| Bento cards | fadeUp each | 500–650ms | 500ms | `--ease-out` |
| Scroll cue | Fade in | 700ms | 400ms | `--ease-out` |

### 14.2 Scroll Reveals (IntersectionObserver)

| Element | Animation | Duration | Stagger | Threshold |
|---|---|---|---|---|
| Section header | fadeUp 20px | 600ms | — | 0.15 |
| Section desc | fadeUp 12px | 500ms | 100ms after header | 0.15 |
| Card grid items | fadeUp 20px | 500ms | 100ms | 0.12 |
| Timeline cards | fadeUp 16px | 500ms | 150ms | 0.12 |
| Stat blocks | fadeUp 16px | 500ms | 80ms | 0.15 |

### 14.3 Hover Animations

| Element | Properties | Duration | Easing |
|---|---|---|---|
| Button primary | `translateY(-2px)` + shadow | 200ms | `--ease-spring` |
| Button ghost | `border-color` + `color` | 150ms | `--ease-out` |
| Card | `translateY(-3px)` + shadow | 250ms | `--ease-out` |
| Social icon | `border-color` + `color` + bg | 200ms | `--ease-out` |
| Nav link | `color` + underline opacity | 200ms | `--ease-out` |
| Skill pill | `border-color` + `color` | 200ms | `--ease-out` |

### 14.4 Ambient Animations

| Element | Animation | Duration | Note |
|---|---|---|---|
| Hero gradient orb | Translate + scale cycle | 20s | 5–10px, `opacity: 0.06` |
| Status dot pulse | `box-shadow` pulse | 2.4s | 50% intensity |
| Gradient text | `background-position` shift | 5s | 300% bg-size |
| Progress bar | Width update on scroll | Instant | passive listener |

### 14.5 Reduced Motion Override

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .reveal { opacity: 1 !important; transform: none !important; }
}
```

### 14.6 Performance Rules

- **Never animate**: `width`, `height`, `top`, `left`, `margin`, `padding`
- **Safe to animate**: `transform`, `opacity`, `background-position`, `box-shadow`, `border-color`, `color`
- **Max simultaneous**: ≤3 animations at any time (excluding ambient background)

---

## 15. INTERACTION SPECIFICATION

### 15.1 Scroll

| Behavior | Implementation |
|---|---|
| Smooth anchor scroll | `scroll-behavior: smooth` on `<html>` |
| IntersectionObserver reveals | Single observer, 0.12–0.15 threshold |
| Progress bar | Passive listener, RAF throttle |
| Active nav detection | Second IO, `-45% 0px -50% 0px` rootMargin |

### 15.2 Click/Tap

| Element | Effect |
|---|---|
| Nav link | Smooth scroll, close mobile menu |
| Button | `scale(0.97)` on mousedown |
| External link | `target="_blank" rel="noopener"` |
| Mobile hamburger | Toggle menu + `aria-expanded` |

### 15.3 Keyboard

| Key | Context | Action |
|---|---|---|
| Tab | Anywhere | Move focus forward |
| Shift+Tab | Anywhere | Move focus backward |
| Enter/Space | Focused button | Activate |
| Enter | Focused link | Navigate |
| Escape | Mobile menu | Close, return focus to toggle |
| Escape | Any focused element | Blur |

### 15.4 Touch

Tap = click. Swipe = natural scroll. No gesture override.

---

## 16. RESPONSIVE SPECIFICATION

### 16.1 Desktop (≥1024px)

| Property | Value |
|---|---|
| Grid | 12 columns, 24px gap |
| Container | max-width 1200px, centered |
| Font scale | Full scale (--text-4xl hero) |
| Nav | Full horizontal + CTA button |
| Hero | 7/5 split with bento |
| About | 2-column (6/6), 80px gap |
| Experience | Full-width cards |
| Skills | 3-column grid |
| Projects | Featured horizontal + 2-column grid |
| Education | 2-column grid |
| Certs | Auto-fill 4-column |
| Contact | Centered CTA box |

### 16.2 Tablet (640–1023px)

| Property | Value |
|---|---|
| Container | 32px padding |
| Hero | Single column, bento below |
| About | 2-column (narrow gap) or single |
| Projects | 2-column or single |
| All | Slightly reduced type scale |

### 16.3 Mobile (≤639px)

| Property | Value |
|---|---|
| Container | 16px padding |
| Grid | 4 columns, 16px gap |
| Nav | 56px height, hamburger |
| Hero | No bento, condensed lede |
| About → Contact | All single column |
| Font scale | One step down from tablet |

---

## 17. USER JOURNEY

### Stage 1: Landing (0–3s)
- Loading screen → Hero staggers in
- **Visitor thinks**: "This looks polished. Clean. What's this about?"
- **Feels**: Curiosity

### Stage 2: Exploration (3–15s)
- Scroll → content reveals progressively
- **Thinks**: "VLSI + AI — that's unusual. Let me see what they've built."
- **Feels**: Growing interest

### Stage 3: Trust (15–45s)
- Hits Experience + Certifications
- **Thinks**: "Turing, Deccan, NVIDIA, Anthropic — this is real."
- **Feels**: Confidence

### Stage 4: Technical Credibility (30–60s)
- Clicks through to GitHub / live demos
- **Thinks**: "Code checks out. No red flags."
- **Feels**: Verification

### Stage 5: Conversion (60s+)
- Reaches Contact or clicks "Let's Connect"
- **Thinks**: "How do I reach them?"
- **Feels**: Positive urgency

### Stage 6: Post-Visit
- Shares, bookmarks, or reaches out
- **Remembers**: "The VLSI/AI person from India with the impressive open-source work."

---

## 18. IMPLEMENTATION PHASES

### Phase 1 — Foundation

| Task | Complexity | Time | Risk |
|---|---|---|---|
| HTML shell with landmarks | Low | 30min | Low |
| CSS custom properties | Low | 30min | Low |
| CSS reset + base typography | Low | 30min | Low |
| 12-column grid system | Low | 30min | Low |

**Total**: ~2–3 hours

### Phase 2 — Layout Shell

| Task | Complexity | Time | Risk |
|---|---|---|---|
| Navigation (desktop + mobile) | Medium | 1–2h | Low |
| Hero (content + background) | Medium | 1–2h | Low |
| Footer | Low | 30min | Low |
| Scroll progress bar | Low | 15min | Low |
| IntersectionObserver for nav | Medium | 30min | Low |

**Total**: ~4–6 hours

### Phase 3 — Content Sections

| Task | Complexity | Time | Risk |
|---|---|---|---|
| About (prose + skills + social) | Medium | 1–2h | Low |
| Experience (5 cards) | Medium | 1–2h | Low |
| Skills (3 groups) | Medium | 1h | Low |
| Projects (featured + grid) | High | 2–4h | Medium |
| Education (2 cards) | Low | 30min | Low |
| Certifications (14 cards) | Medium | 1–2h | Low |
| Contact (CTAs + optional form) | Medium | 1h | Medium |

**Total**: ~8–12 hours

### Phase 4 — Content Population

| Task | Complexity | Time | Risk |
|---|---|---|---|
| Copy-edit all text | Low | 1h | Low |
| Optimize all images | Medium | 1h | Low |
| Create placeholder images | Low | 30min | Low |
| Add all external links | Low | 30min | Low |
| Verify all links | Low | 30min | Low |

**Total**: ~2–3 hours

### Phase 5 — Animations

| Task | Complexity | Time | Risk |
|---|---|---|---|
| CSS entrance keyframes | Low | 30min | Low |
| IntersectionObserver scroll reveals | Medium | 1h | Low |
| Hover transitions on all elements | Medium | 1h | Low |
| Loading sequence | Medium | 1h | Low |
| Reduced-motion override | Low | 15min | Low |

**Total**: ~4–5 hours

### Phase 6 — Interactions

| Task | Complexity | Time | Risk |
|---|---|---|---|
| Mobile hamburger menu | Medium | 1h | Low |
| Focus trap for mobile menu | Medium | 30min | Low |
| Active nav tracking | Medium | 30min | Low |
| Keyboard testing + fixes | Low | 30min | Low |

**Total**: ~2 hours

### Phase 7 — Optimization

| Task | Complexity | Time | Risk |
|---|---|---|---|
| Minify HTML/CSS/JS | Low | 30min | Low |
| Image lazy loading | Low | 15min | Low |
| Preconnect/preload hints | Low | 15min | Low |
| Lighthouse test | Low | 15min | Low |
| Fix issues found | Medium | 1h | Medium |

**Total**: ~2–3 hours

### Phase 8 — Accessibility

| Task | Complexity | Time | Risk |
|---|---|---|---|
| Skip link | Low | 5min | Low |
| Color contrast audit | Low | 30min | Low |
| ARIA audit | Medium | 1h | Low |
| Keyboard-only testing | Medium | 1h | Low |
| Screen reader testing | Medium | 1–2h | Medium |
| Fix issues found | Medium | 1h | Medium |

**Total**: ~4–6 hours

### Phase 9 — Testing

| Task | Complexity | Time | Risk |
|---|---|---|---|
| Cross-browser desktop | Low | 1h | Low |
| Mobile testing | Low | 1h | Low |
| Tablet testing | Low | 30min | Low |
| Slow network (3G) | Low | 15min | Low |
| Reduced motion testing | Low | 15min | Low |
| Verify all external links | Low | 15min | Low |

**Total**: ~2–4 hours

### Phase 10 — Launch

| Task | Complexity | Time | Risk |
|---|---|---|---|
| OG + Twitter meta tags | Low | 15min | Low |
| JSON-LD structured data | Low | 30min | Low |
| Favicon + apple-touch-icon | Low | 15min | Low |
| Deploy to GitHub Pages | Low | 15min | Low |
| Update index.html rotation | Low | 5min | Low |
| Production smoke test | Low | 15min | Low |

**Total**: ~2 hours

---

## 19. APPENDIX

### 19.1 File Specification

**Filename**: `portfolio-premium.html`
**Estimated size**: 800–1000 lines (compact CSS), 1500–1800 lines with comments

**Structure**:
```
<!DOCTYPE html>
<html lang="en" class="js">
<head>
  <!-- Meta tags (charset, viewport, description, OG, Twitter, canonical) -->
  <!-- Preconnect hints -->
  <!-- Google Fonts link -->
  <!-- Critical CSS (design tokens + base + layout + components) -->
  <!-- Deferred animations CSS -->
</head>
<body>
  <!-- Skip link -->
  <!-- Loading screen -->
  <!-- Navigation -->
  <!-- Hero -->
  <!-- About -->
  <!-- Experience -->
  <!-- Skills -->
  <!-- Projects -->
  <!-- Education -->
  <!-- Certifications -->
  <!-- Contact -->
  <!-- Footer -->
  <script defer>
    // Mobile menu toggle
    // IntersectionObserver for scroll reveals
    // IntersectionObserver for active nav
    // Scroll progress bar
    // Loading screen skip on repeat visit
    // Reduced motion check
  </script>
</body>
</html>
```

### 19.2 CSS Key Savings vs Current Portfolio

- Remove canvas animations (~100 lines saved vs v5/v6/v7)
- Remove custom cursor (~40 lines saved vs v5/v6/v7/creative)
- Remove multiple competing gradients (1 master gradient vs 3–4)
- Reduce keyframes from ~15–20 (creative/v5) to ~10

### 19.3 Scalability

| Action | Steps |
|---|---|
| Add a project | Add `<article>` to grid + optional image |
| Add a certification | Add `<div>` to grid + optional logo |
| Add experience | Add card to timeline in order |
| Add a skill | Add row to group |
| Add a section | Add `<section>` + nav link + IO registration |

### 19.4 Final Verification Checklist

- [ ] All links work (internal + external)
- [ ] All images have alt text
- [ ] No merge conflict markers (`<<<<<<<`)
- [ ] Page renders without JS
- [ ] Page renders with `prefers-reduced-motion: reduce`
- [ ] Full keyboard navigation works
- [ ] Skip link is first tabbable element
- [ ] Mobile menu opens/closes correctly
- [ ] All sections tracked in nav
- [ ] Progress bar: 0% at top, 100% at bottom
- [ ] Hero is actual `<h1>`
- [ ] Google Fonts load correctly
- [ ] OG/Twitter preview looks correct
- [ ] Lighthouse ≥ 95
- [ ] Color contrast passes WCAG AA
- [ ] No console errors
- [ ] 404 page (if created) returns proper status

---

*End of Specification. This document is the complete blueprint for portfolio-premium.html — every design, interaction, animation, and accessibility decision is documented. No design judgment calls are required during implementation.*
