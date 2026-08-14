# PORTFOLIO PLATFORM — MULTI-VERSION ARCHITECTURE

## Codename: **Project Loom**

*Loom: a framework that weaves many distinct threads (themes, components, data) into a coherent whole — where each thread is independent, replaceable, and reusable.*

---

## TABLE OF CONTENTS

1. [Architecture Philosophy](#1-architecture-philosophy)
2. [Repository Structure](#2-repository-structure)
3. [Shared Content System](#3-shared-content-system)
4. [Component Architecture](#4-component-architecture)
5. [Theme System](#5-theme-system)
6. [CSS Architecture](#6-css-architecture)
7. [Animation Architecture](#7-animation-architecture)
8. [JavaScript Architecture](#8-javascript-architecture)
9. [Build System](#9-build-system)
10. [Version Strategy](#10-version-strategy)
11. [SEO Architecture](#11-seo-architecture)
12. [Accessibility Strategy](#12-accessibility-strategy)
13. [Performance Strategy](#13-performance-strategy)
14. [Deployment Strategy](#14-deployment-strategy)
15. [Maintainability](#15-maintainability)
16. [Implementation Roadmap](#16-implementation-roadmap)
17. [Risk Assessment](#17-risk-assessment)
18. [Comparison: Current vs New](#18-comparison-current-vs-new)
19. [Appendix](#19-appendix)

---

## 1. ARCHITECTURE PHILOSOPHY

### Core Principles

| Principle | Meaning |
|---|---|
| **One source of truth** | Content is defined once, consumed by every version |
| **Theme is a plugin** | Each version is a theme that plugs into a shared platform |
| **Component, not page** | Build reusable UI blocks, not monolithic pages |
| **Data drives everything** | Content and presentation are fully decoupled |
| **No duplication** | If two versions share something, it lives in shared space |
| **Preserve the past** | Existing portfolio versions are never touched |

### Mental Model

```
┌─────────────────────────────────────────────────────────┐
│                    SHARED PLATFORM                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Content  │  │ Assets   │  │ Utilities │  │ SEO      │ │
│  │ Data     │  │ Images   │  │ Helpers   │  │ Metadata │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
├─────────────────────────────────────────────────────────┤
│                    THEME LAYER                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Theme    │  │ Design   │  │ Animation│  │ Layout   │ │
│  │ Tokens   │  │ System   │  │ Presets  │  │ Grid     │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
├─────────────────────────────────────────────────────────┤
│                    VERSION OUTPUT                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐               │
│  │ V9       │  │ V10      │  │ V11      │  ...          │
│  │ Premium  │  │ AI       │  │ Cyberpunk│               │
│  └──────────┘  └──────────┘  └──────────┘               │
└─────────────────────────────────────────────────────────┘
```

### Data Flow

```
data.json              (content — single source of truth)
    ↓
build.js               (resolves component + theme)
    ↓
[theme]/               (design tokens, component overrides, animations)
    ↓
dist/<vX-name>/        (final static output per version)
index.html
    ↓
Deploy to GitHub Pages
```

---

## 2. REPOSITORY STRUCTURE

```
portfolio-main/
│
├── index.html                       # EXISTING — untouched splash loader
├── portfolio-v1.html                # EXISTING — untouched
├── portfolio-v2.html                # EXISTING — untouched
├── portfolio-v5.html                # EXISTING — untouched
├── portfolio-v6.html                # EXISTING — untouched
├── portfolio-v7.html                # EXISTING — untouched
├── portfolio-v8.html                # EXISTING — untouched
├── portfolio-creative.html          # EXISTING — untouched
│
├── img/                             # EXISTING — shared image assets
│
├── platform/                        # ★ NEW — Shared Platform Code
│   ├── index.html                   #    Build entry point (master template)
│   ├── data.json                    #    Single source of truth for ALL content
│   │
│   ├── tokens/                      #    Design token presets
│   │   ├── core.json                #       Base tokens all themes inherit
│   │   ├── premium.json             #       Theme: Premium
│   │   ├── ai.json                  #       Theme: AI-Inspired
│   │   ├── cyberpunk.json           #       Theme: Cyberpunk
│   │   └── glass.json               #       Theme: Glass
│   │
│   ├── css/                         #    Shared CSS
│   │   ├── reset.css                #       CSS reset
│   │   ├── base.css                 #       Typography, grid, layout utilities
│   │   ├── animations.css           #       Animation keyframes library
│   │   └── utilities.css            #       Helper classes
│   │
│   ├── js/                          #    Shared JavaScript
│   │   ├── main.js                  #       Entry point (deferred)
│   │   ├── router.js                #       Section navigation + hash routing
│   │   ├── scroll-reveal.js         #       IntersectionObserver engine
│   │   ├── mobile-nav.js            #       Mobile menu behavior
│   │   ├── progress-bar.js          #       Scroll progress indicator
│   │   ├── theme-loader.js          #       Resolves theme tokens → CSS vars
│   │   └── utils.js                 #       Debounce, throttle, helpers
│   │
│   ├── components/                  #    Shared HTML partials ({{ variable }})
│   │   ├── head.html                #       <head> with meta, SEO, fonts
│   │   ├── nav.html                 #       Navigation bar
│   │   ├── hero.html                #       Hero section
│   │   ├── about.html               #       About section
│   │   ├── experience.html          #       Experience section
│   │   ├── skills.html              #       Skills section
│   │   ├── projects.html            #       Projects grid
│   │   ├── education.html           #       Education section
│   │   ├── certifications.html      #       Certifications grid
│   │   ├── contact.html             #       Contact section
│   │   ├── footer.html              #       Footer
│   │   └── loader.html              #       Loading screen
│   │
│   ├── sections/                    #    Section-level CSS per component
│   │   ├── nav.css
│   │   ├── hero.css
│   │   ├── about.css
│   │   ├── experience.css
│   │   ├── skills.css
│   │   ├── projects.css
│   │   ├── education.css
│   │   ├── certifications.css
│   │   ├── contact.css
│   │   └── footer.css
│   │
│   └── lib/                         #    Build scripts (Node.js)
│       ├── build.js                 #       Build orchestrator
│       ├── inject-data.js           #       Reads data.json → populates templates
│       ├── inject-theme.js          #       Reads theme tokens → CSS variables
│       ├── minify.js                #       HTML/CSS/JS minification
│       └── generate-sitemap.js      #       SEO sitemap generator
│
├── themes/                          # ★ NEW — Each theme is a folder
│   ├── premium/                     #    Version 9
│   │   ├── theme.json               #       Token overrides, fonts, layout choice
│   │   ├── style.css                #       Component overrides, theme-specific
│   │   ├── script.js                #       Theme-specific JS (optional)
│   │   ├── preview.jpg              #       Splash router thumbnail
│   │   └── meta.json                #       Name, description, version #
│   │
│   ├── ai/                          #    Version 10
│   │   ├── theme.json
│   │   ├── style.css
│   │   ├── script.js
│   │   ├── preview.jpg
│   │   └── meta.json
│   │
│   ├── cyberpunk/                   #    Version 11
│   │   ├── theme.json
│   │   ├── style.css
│   │   ├── script.js
│   │   ├── preview.jpg
│   │   └── meta.json
│   │
│   └── _template/                   #    Scaffold template for new themes
│       ├── theme.json
│       ├── style.css
│       ├── meta.json
│       └── README.md
│
├── dist/                            # ★ NEW — Build output (deploys to GitHub Pages)
│   ├── index.html                   #    Splash loader (generated)
│   ├── v9-premium/
│   │   └── index.html
│   ├── v10-ai/
│   │   └── index.html
│   ├── v11-cyberpunk/
│   │   └── index.html
│   └── v12-glass/
│       └── index.html
│
├── scripts/                         # ★ NEW — Automation scripts
│   ├── build-all.sh                 #    Build every theme
│   ├── build-theme.sh               #    Build a single theme
│   ├── dev-server.sh                #    Local dev server with live reload
│   ├── new-theme.sh                 #    Scaffold a new theme folder
│   └── update-data.sh               #    Regenerate all themes from data.json
│
├── PORTFOLIO_PREMIUM_SPEC.md        # EXISTING — spec document
├── PORTFOLIO_PLATFORM_ARCHITECTURE.md  # ★ THIS FILE
├── graphify-out/                    # EXISTING — knowledge graph artifact
├── .claude/                         # EXISTING — Claude config
├── .gitignore
└── README.md
```

### Folder Purpose Summary

| Folder | Purpose | Shared? |
|---|---|---|
| `img/` | All image assets | Yes — every theme references this |
| `platform/` | Shared code, data, components, build scripts | Yes — the engine |
| `platform/tokens/` | Design token presets (core + per-theme) | Core shared, per-theme files separate |
| `platform/css/` | Base CSS (reset, grid, utilities, animations) | Yes — every theme inherits |
| `platform/js/` | Shared JS (scroll, nav, router, utils) | Yes — every theme uses |
| `platform/components/` | HTML partials with `{{variable}}` placeholders | Yes — populated by build engine |
| `platform/sections/` | Component-level CSS for each section | Yes — themes can override selectively |
| `platform/lib/` | Node.js build scripts | Dev only |
| `themes/` | Individual theme definitions | No — one folder per theme, isolated |
| `dist/` | Built output (what gets deployed) | No — regenerated on every build |
| `scripts/` | Shell/CLI automation | Dev only |

---

## 3. SHARED CONTENT SYSTEM

### 3.1 Single Source of Truth: `platform/data.json`

Every piece of portfolio content lives in one file. Every theme reads from it.

```jsonc
{
  "$schema": "version-1.0",
  "updated": "2026-07-30",

  "person": {
    "name": {
      "first": "Rama",
      "middle": "Krishna",
      "last": "Ketha",
      "display": "Rama Krishna Ketha",
      "initials": "RK"
    },
    "email": "ramasketha14093@gmail.com",
    "location": {
      "city": "Palacole",
      "state": "Andhra Pradesh",
      "country": "India"
    },
    "status": "Available for opportunities",
    "roleLine": "VLSI Physical Design · Top 1% AI Evaluator · Open Source Builder",
    "tagline": "Physical Design Engineer turning RTL into silicon — and a Top 1% AI Evaluator building the open-source EDA tools I wished existed.",
    "aboutParagraphs": [
      "I'm a Physical Design Engineer in VLSI ASIC design, focused on delivering high-quality chip design solutions across the full flow — from synthesis and floorplan through placement, CTS, and routing using OpenROAD and commercial EDA tools like DC, Genus, PrimeTime, ICC2, and Innovus.",
      "Beyond silicon, I'm recognized as a Top 1% AI Evaluator at Deccan AI Experts — with hands-on experience in LLM response evaluation, RLHF preference ranking, tool-based validation, and structured quality assessment of AI-generated outputs.",
      "I build open source EDA tools to solve real frustrations in synthesis workflows. My flagship project, VLSI Hub, replaces manual log reading and spreadsheet-based QoR tracking with a browser-based intelligence platform. No backend — all parsing runs locally.",
      "I also write on Medium, translating VLSI engineering concepts — clock trees, timing analysis, ECOs — into life strategies and reflections."
    ]
  },

  "stats": [
    { "value": "Top 1%", "label": "AI Evaluator at Deccan AI Experts" },
    { "value": "49+",   "label": "SDC validation checks in open source tooling" },
    { "value": "5",     "label": "Open source projects built and shipped" },
    { "value": "13+",   "label": "Certifications across AI, VLSI, and software" }
  ],

  "experience": [
    {
      "id": "turing",
      "company": "Turing",
      "role": "Engineering Design Specialist",
      "period": { "start": "2026-04", "end": null },
      "duration": "4 mos",
      "location": "Remote",
      "type": "Full-time",
      "category": "VLSI + AI",
      "bullets": [
        "Design and validate engineering problems for training and evaluating advanced AI/LLM systems on VLSI and ASIC design workflows.",
        "Develop synthesis-driven RTL optimization tasks — fanout reduction, timing closure, area trade-offs, multi-objective design constraints.",
        "RTL analysis using Verilog with open-source EDA: Yosys, OpenSTA, OpenROAD (Sky130 PDK).",
        "Build automated evaluation scripts (eval_run_flow.sh, grader.py) for synthesis, STA, and QoR comparison."
      ]
    },
    {
      "id": "deccan-ai",
      "company": "Deccan AI Experts",
      "role": "AI Evaluator — Freelance",
      "period": { "start": "2025-07", "end": null },
      "duration": "1 yr 1 mo",
      "location": "Remote",
      "type": "Freelance",
      "category": "AI",
      "achievement": "Top 1% Performer",
      "bullets": [
        "Evaluated AI-generated responses using structured rubrics and quality guidelines.",
        "Identified major and minor issues in instruction following, relevance, and completeness.",
        "Wrote structured justifications to improve model performance and reasoning quality.",
        "Recognized as a Top 1% performer for consistent high-quality evaluation work."
      ]
    },
    {
      "id": "telus",
      "company": "TELUS Digital AI Data Solutions",
      "role": "Personalized Internet Ads Assessor — Telugu (IN)",
      "period": { "start": "2025-05", "end": "2025-10" },
      "duration": "6 mos",
      "location": "Remote",
      "type": "Contract",
      "category": "AI",
      "bullets": [
        "Evaluated online advertisements for quality, relevance, and accuracy to improve ad performance.",
        "Contributed to data annotation and AI model training across diverse ad types and user intent categories."
      ]
    },
    {
      "id": "dpiind",
      "company": "DPIIND",
      "role": "Design Engineer Trainee",
      "period": { "start": "2023-09", "end": null },
      "duration": "2 yrs 11 mos",
      "location": "Bengaluru, Karnataka — on-site",
      "type": "Full-time",
      "category": "VLSI",
      "bullets": [
        "VLSI ASIC physical design, focused on delivering high-quality and reliable chip design solutions."
      ]
    },
    {
      "id": "nvidia",
      "company": "NVIDIA",
      "role": "Hardware Engineer — Contract",
      "period": { "start": "2026-04", "end": null },
      "duration": "Present",
      "location": "Remote",
      "type": "Contract",
      "category": "VLSI",
      "bullets": [
        "Working as a Hardware Engineer (contractor) at NVIDIA, applying VLSI and silicon engineering expertise."
      ]
    }
  ],

  "skills": [
    {
      "category": "VLSI / Hardware",
      "items": [
        { "name": "Physical Design",          "level": "Expert",           "years": 3 },
        { "name": "Static Timing Analysis",   "level": "Proficient",      "years": 2 },
        { "name": "RTL-to-GDSII",             "level": "Proficient",      "years": 2 },
        { "name": "Verilog",                  "level": "Proficient",      "years": 2 },
        { "name": "OpenROAD",                 "level": "Proficient",      "years": 1 },
        { "name": "Yosys",                    "level": "Proficient",      "years": 1 },
        { "name": "OpenSTA",                  "level": "Proficient",      "years": 1 },
        { "name": "SDC Constraints",          "level": "Expert",           "years": 3 },
        { "name": "Sky130 PDK",               "level": "Working Knowledge","years": 1 }
      ]
    },
    {
      "category": "AI / ML",
      "items": [
        { "name": "LLM Evaluation",           "level": "Expert",           "years": 2 },
        { "name": "RLHF",                     "level": "Proficient",      "years": 1 },
        { "name": "Prompt Engineering",       "level": "Expert",           "years": 2 },
        { "name": "RAG / ChromaDB",           "level": "Proficient",      "years": 1 },
        { "name": "Data Annotation",          "level": "Proficient",      "years": 1 }
      ]
    },
    {
      "category": "Dev / Tools",
      "items": [
        { "name": "Python",                   "level": "Proficient",      "years": 3 },
        { "name": "React 18",                 "level": "Proficient",      "years": 1 },
        { "name": "Streamlit",                "level": "Proficient",      "years": 1 },
        { "name": "Docker",                   "level": "Working Knowledge","years": 1 },
        { "name": "Bash",                     "level": "Proficient",      "years": 2 },
        { "name": "Git",                      "level": "Proficient",      "years": 3 }
      ]
    }
  ],

  "projects": [
    {
      "id": "vlsi-hub",
      "title": "VLSI Hub",
      "type": "Open Source · EDA Platform",
      "description": "Browser-based EDA intelligence platform replacing manual log reading and spreadsheet QoR tracking. Features Log Analyzer, Timing Viewer, Run Comparison, QoR Trends, SDC Tools, and Fixes Advisor. All parsing runs in-browser — no backend, no data leaves your machine.",
      "image": "img/vlsihub.jpg",
      "tags": ["React 18", "Vite", "Recharts", "Vercel"],
      "links": {
        "live": "https://vlsi-hub.vercel.app",
        "code": "https://github.com/RAMA-L7/vlsi-hub"
      },
      "featured": true
    },
    {
      "id": "sdc-tools",
      "title": "SDC Tools",
      "type": "Open Source · Developer Tool",
      "description": "Python/Streamlit web app for validating and generating SDC constraint files. 49 checks across errors, warnings, and best-practice tips. Full SDC Generator with native .sdc file download.",
      "image": "img/sdctools.jpg",
      "tags": ["Python", "Streamlit", "SDC"],
      "links": {
        "live": "https://sdc-tools-8mxtuhwy5myvejdcmpuwbp.streamlit.app",
        "code": "https://github.com/RAMA-L7/sdc-tools"
      },
      "featured": false
    },
    {
      "id": "private-ai-document-assistant",
      "title": "Private AI Document Assistant",
      "type": "AI · Local LLM",
      "description": "Offline RAG-based chatbot for querying VLSI Physical Design PDFs locally. Uses llama-cpp-python (Mistral-7B), ChromaDB vector search, and sentence-transformers. No API, no cloud, no internet required.",
      "image": "img/privateai.jpg",
      "tags": ["Python", "Mistral-7B", "ChromaDB", "Streamlit"],
      "links": {
        "live": null,
        "code": "https://github.com/rama-l7/local-vlsi-rag-chatbot"
      },
      "featured": false
    },
    {
      "id": "bilingual-dataset",
      "title": "Bilingual Chatbot Dataset (Telugu–English)",
      "type": "AI · Dataset",
      "description": "120+ realistic conversations across education, health, weather, and agriculture for AI chatbot training in low-resource Indian languages. Includes JSON formatting and validation scripts.",
      "image": null,
      "tags": ["Data Annotation", "Multilingual AI", "JSON"],
      "links": {
        "live": null,
        "code": "https://github.com/RAMA-L7"
      },
      "featured": false
    },
    {
      "id": "rtl-to-reality",
      "title": "From RTL to Reality — VLSI Life Series",
      "type": "Writing · Engineering Philosophy",
      "description": "Articles translating VLSI engineering concepts into life strategies. Topics: clock gating and boundaries, ECOs and personal pivots, timing analysis and goal review. Engineering meets self-reflection.",
      "image": "img/medium.jpg",
      "tags": ["Medium", "Technical Writing"],
      "links": {
        "live": "https://medium.com/@ramasketha14093",
        "code": null
      },
      "featured": false
    },
    {
      "id": "talentscout-ai",
      "title": "TalentScout AI",
      "type": "AI · Talent Matching",
      "description": "AI-powered Talent Scouting & Engagement agent built for the Deccan AI Catalyst Hackathon. Parses job descriptions, scores candidate profiles, and produces explainable ranked shortlists with Match and Interest scores.",
      "image": "img/talentscout.jpg",
      "tags": ["Python", "Streamlit", "NLP", "Sentence Transformers", "Scikit-learn"],
      "links": {
        "live": "https://talentscout-ai-logucneci4dfrxsxq3ypu4.streamlit.app",
        "code": "https://github.com/RAMA-L7/talentscout-ai"
      },
      "featured": false
    },
    {
      "id": "ai-research-agent",
      "title": "AI Research Agent",
      "type": "AI · Automation",
      "description": "Autonomous research agent built with Google Apps Script, Gemini API, and Custom Search. Auto-generates AI topics, fetches real articles, analyzes with Gemini, and emails a weekly digest — zero servers, 100% free.",
      "image": "img/airesearch.png",
      "tags": ["Google Apps Script", "Gemini API", "JavaScript", "Automation"],
      "links": {
        "live": null,
        "code": "https://github.com/RAMA-L7/ai-research-agent"
      },
      "featured": false
    },
    {
      "id": "taaft-automation",
      "title": "TAAFT Automation",
      "type": "Automation · Google Apps Script",
      "description": "Google Apps Script pipeline that turns the TAAFT newsletter into a structured Google Sheets database — tracking AI Prompts, Products, and Research with dedupe, weekly email reports, and a 100+ email backfill.",
      "image": "img/taaft.png",
      "tags": ["Google Apps Script", "Google Sheets", "Automation"],
      "links": {
        "live": null,
        "code": null
      },
      "featured": false
    },
    {
      "id": "local-rag-chatbot",
      "title": "Local RAG Chatbot",
      "type": "AI · Local LLM",
      "description": "Fully offline RAG chatbot for VLSI Physical Design PDFs using llama-cpp-python, ChromaDB, and sentence-transformers. Custom pipeline for chunking, embedding, retrieval, and generation — no cloud, no API.",
      "image": "img/localrag.png",
      "tags": ["Python", "llama-cpp-python", "ChromaDB", "Sentence-Transformers"],
      "links": {
        "live": null,
        "code": "https://github.com/RAMA-L7/vlsi-rag-chatbot"
      },
      "featured": false
    }
  ],

  "education": [
    {
      "degree": "B.Tech",
      "field": "Electronics and Communications Engineering",
      "institution": "Swarnandhra College of Engineering & Technology",
      "location": "Narasapur",
      "period": { "start": "2020-11", "end": "2023-03" }
    },
    {
      "degree": "Diploma",
      "field": "Electrical, Electronics and Communications Engineering",
      "institution": "Smt. B. Seetha Polytechnic College — Sri Vishnu Educational Society",
      "period": { "start": "2014-06", "end": "2019-04" }
    }
  ],

  "certifications": [
    { "issuer": "Deccan AI Experts",       "credential": "Certificate of Excellence + Top 1% Performer",          "date": "2026-03", "logo": "img/deccan.jpg",    "id": null },
    { "issuer": "Anthropic",               "credential": "AI Fluency Framework & Foundations",                    "date": "2026-03", "logo": "img/anthropic.jpg", "id": "pywi5y4krqmr" },
    { "issuer": "Anthropic",               "credential": "Claude 101",                                           "date": "2026-03", "logo": "img/anthropic.jpg", "id": "x5bxeytpt33j" },
    { "issuer": "Google Cloud",            "credential": "Introduction to Responsible AI",                        "date": "2026-01", "logo": "img/gcloud.jpg",    "id": null },
    { "issuer": "Google Cloud",            "credential": "Introduction to Vertex AI Studio",                      "date": "2026-01", "logo": "img/gcloud.jpg",    "id": null },
    { "issuer": "Soul AI",                 "credential": "AI Evaluation — LLM Prompt & Response Analysis",         "date": "2025-07", "logo": "img/soulai.jpg",    "id": null },
    { "issuer": "Soul AI",                 "credential": "Prompting 101",                                         "date": "2025-07", "logo": "img/soulai.jpg",    "id": null },
    { "issuer": "Efforts Consulting",      "credential": "Lean Six Sigma Yellow Belt",                            "date": "2022-10", "logo": null,               "id": "LSSYB-10/7771" },
    { "issuer": "HCL GUVI",               "credential": "Python",                                                "date": "2022-03", "logo": null,               "id": null },
    { "issuer": "Simplilearn",             "credential": "Programming with Python 3.X",                            "date": "2022-03", "logo": null,               "id": null },
    { "issuer": "OpenAI",                  "credential": "AI Foundations",                                        "date": "2026-06", "logo": "img/openai.jpg",   "id": null },
    { "issuer": "BitDegree",               "credential": "WordPress",                                             "date": "2022-05", "logo": null,               "id": null },
    { "issuer": "learnmall.in",            "credential": "Microsoft Excel Masterclass",                            "date": "2022-03", "logo": null,               "id": null },
    { "issuer": "HCL GUVI",               "credential": "Basics of Internet",                                    "date": "2022-03", "logo": null,               "id": null }
  ],

  "social": {
    "email":    { "url": "mailto:ramasketha14093@gmail.com",                          "label": "Email",    "icon": "✉" },
    "linkedin": { "url": "https://www.linkedin.com/in/rama-krishna-ketha-aa17751b9",  "label": "LinkedIn", "icon": "in" },
    "github":   { "url": "https://github.com/RAMA-L7",                                "label": "GitHub",   "icon": "⌥" },
    "medium":   { "url": "https://medium.com/@ramasketha14093",                       "label": "Medium",   "icon": "M" },
    "portfolio":{ "url": "https://rama-l7.github.io/",                                "label": "Portfolio","icon": "◈" }
  },

  "seo": {
    "title": "Rama Krishna Ketha — VLSI Engineer & AI Evaluator",
    "description": "Physical Design Engineer (VLSI/ASIC) and Top 1% AI Evaluator building open-source EDA tooling. RTL-to-GDSII, LLM evaluation, and open-source engineering.",
    "ogImage": "img/banner.jpg",
    "url": "https://rama-l7.github.io/",
    "twitter": "@ramasketha14093"
  }
}
```

### 3.2 Data Editing Workflow

1. Open `platform/data.json`
2. Edit any field (project, experience, skill, certification, etc.)
3. Run `./scripts/build-all.sh`
4. Every theme rebuilds with updated content

**No manual HTML editing for content ever again.**

---

## 4. COMPONENT ARCHITECTURE

### 4.1 Component Pattern

Each component in `platform/components/` is an HTML partial with `{{mustache}}`-style placeholders:

```html
<!-- platform/components/experience.html -->
<section id="experience" class="section">
  <header class="section-header">
    <span class="eyebrow">{{section.experience.eyebrow}}</span>
    <h2 class="section-title">{{section.experience.title}}</h2>
  </header>
  <div class="timeline">
    {{#experience}}
    <article class="exp-card" aria-labelledby="exp-{{id}}">
      <div class="exp-header">
        <span class="exp-date">{{period.startLabel}} – {{period.endLabel}}</span>
        <h3 id="exp-{{id}}" class="exp-company">{{company}}</h3>
        <span class="exp-role">{{role}}</span>
      </div>
      <ul class="exp-bullets">
        {{#bullets}}
        <li>{{.}}</li>
        {{/bullets}}
      </ul>
      {{#achievement}}
      <span class="achievement-badge">{{.}}</span>
      {{/achievement}}
    </article>
    {{/experience}}
  </div>
</section>
```

### 4.2 Component Inventory

| Component | Template | Variables | Theme-Overridable? |
|---|---|---|---|
| `head.html` | `<head>` block | `seo.*`, tokens | Font links, OG image style |
| `nav.html` | Navigation bar | `person.*`, `nav.links` | Layout (horizontal/vertical/dot), style |
| `hero.html` | Hero section | `person.*`, `stats` | Layout (split/centered/full), bento presence |
| `about.html` | About section | `person.aboutParagraphs`, `skills`, `social` | Grid columns, prose width, skills placement |
| `experience.html` | Timeline | `experience` | Card/timeline/table layout, bullet style |
| `skills.html` | Skill matrix | `skills` | Grid columns, bar/pill/tag display style |
| `projects.html` | Project grid | `projects` | Grid/featured/carousel layout |
| `education.html` | Education cards | `education` | Card/timeline layout |
| `certifications.html` | Cert grid | `certifications` | Grid/list layout, logo size |
| `contact.html` | Contact CTA | `social`, `person.email` | Centered/full-width/split layout |
| `footer.html` | Footer | `person.*`, nav links | Link layout, copyright style |
| `loader.html` | Loading screen | tokens | Minimal/elaborate/branded loading |

### 4.3 Template Engine

A lightweight Node.js script (`platform/lib/inject-data.js`) performs two operations:

1. **Variable injection**: `{{person.name.display}}` → "Rama Krishna Ketha"
2. **Section loops**: `{{#experience}}...{{/experience}}` repeats for each array item

The template engine is intentionally simple — a custom <100-line function using regex replacement. No Handlebars/Mustache dependency needed.

---

## 5. THEME SYSTEM

### 5.1 Theme Token Resolution Chain

Each theme inherits from `core.json` and overrides only what differs:

```
core.json  (base — all themes inherit)
    ↓
theme.json (theme-specific overrides)
    ↓
Combined tokens → injected as CSS custom properties into the page
```

### 5.2 `platform/tokens/core.json` (Base)

```jsonc
{
  "base": {
    "colors": {
      "bg-deep":       "#07080d",
      "bg-surface":    "#0c0e16",
      "bg-card":       "#11131f",
      "text-primary":  "#eef2f8",
      "text-secondary":"#98a5b8",
      "text-tertiary": "#6a7790",
      "accent-cyan":   "#22d3ee",
      "accent-violet": "#8b5cf6"
    },
    "typography": {
      "font-display": "'Space Grotesk', system-ui, sans-serif",
      "font-body":    "'Inter', system-ui, sans-serif",
      "font-mono":    "'JetBrains Mono', ui-monospace, monospace",
      "size-base":    "0.9375rem",
      "size-h1":      "clamp(2.5rem, 5vw, 4rem)"
    },
    "spacing": { "unit": "0.25rem" },
    "radius":  { "md": "10px", "lg": "14px", "full": "9999px" },
    "shadows": { "sm": "0 1px 2px rgba(0,0,0,0.3)", "md": "0 4px 12px rgba(0,0,0,0.25)" }
  }
}
```

### 5.3 `themes/premium/theme.json` (Example)

```jsonc
{
  "extends": "core",
  "tokens": {
    "colors": {
      "accent-cyan":   "#22d3ee",
      "accent-violet": "#8b5cf6",
      "accent-teal":   "#2dd4bf",
      "accent-amber":  "#f59e0b",
      "accent-rose":   "#f43f5e"
    },
    "typography": {
      "font-display": "'Space Grotesk', system-ui, sans-serif",
      "font-body":    "'Inter', system-ui, sans-serif",
      "font-mono":    "'JetBrains Mono', ui-monospace, monospace"
    },
    "layout": {
      "hero": "split",
      "about": "two-column",
      "experience": "timeline-cards",
      "projects": "featured-plus-grid",
      "certifications": "auto-fill-grid"
    }
  },
  "fonts": [
    "Space+Grotesk:wght@500;600;700",
    "Inter:wght@400;500;600",
    "JetBrains+Mono:wght@400;500"
  ],
  "animations": {
    "preset": "premium",
    "entrance": "fade-up",
    "hover": "lift",
    "scroll-reveal": "staggered"
  }
}
```

### 5.4 `themes/ai/theme.json` (Alternative Example)

```jsonc
{
  "extends": "core",
  "tokens": {
    "colors": {
      "bg-deep":       "#050510",
      "bg-surface":    "#0a0a18",
      "bg-card":       "#101028",
      "accent-cyan":   "#00e5ff",
      "accent-violet": "#b388ff",
      "accent-teal":   "#1de9b6"
    },
    "typography": {
      "font-display": "'Syne', system-ui, sans-serif",
      "font-body":    "'DM Sans', system-ui, sans-serif",
      "font-mono":    "'DM Mono', ui-monospace, monospace"
    },
    "layout": {
      "hero": "terminal-split",
      "experience": "grid-cards",
      "projects": "terminal-list"
    }
  },
  "fonts": [
    "Syne:wght@400;600;800",
    "DM+Sans:wght@300;400;500",
    "DM+Mono:wght@400"
  ],
  "animations": {
    "preset": "terminal",
    "entrance": "typewriter",
    "hover": "glow",
    "scroll-reveal": "fade-in"
  }
}
```

### 5.5 Theme Loading Process

1. Page loads → inline `<script id="theme-tokens">` JSON block is read by `theme-loader.js`
2. Every token is injected as a CSS custom property on `:root`
3. Component styles read from these properties — no hardcoded values in component CSS

### 5.6 Theme Folder Contents

| File | Required | Purpose |
|---|---|---|
| `theme.json` | ✅ | Token overrides, font choices, layout selection, animation preset |
| `style.css` | ✅ | All component-level styles for this theme |
| `style-header.css` | ❌ | Critical above-fold CSS (inlined in `<head>` for performance) |
| `script.js` | ❌ | Theme-specific JS (custom interactions, unique features) |
| `meta.json` | ✅ | Name, version, author, description |
| `preview.jpg` | ❌ | Thumbnail for the splash router card |

---

## 6. CSS ARCHITECTURE

### 6.1 Layer Structure

Each theme's CSS is organized in layers:

```css
/* LAYER 1: Design Tokens (from theme.json → injected CSS variables) */
:root {
  --color-bg:        #07080d;
  --color-text:      #eef2f8;
  --color-accent:    #22d3ee;
  --font-display:    'Space Grotesk', sans-serif;
  --spacing-section: 96px;
  /* ... all tokens from theme.json ... */
}

/* LAYER 2: Base + Reset (from platform/css/reset.css + base.css) */

/* LAYER 3: Component Styles (theme's own style.css) */
/* .hero { } .nav { } .card { } — all using var(--*) tokens */

/* LAYER 4: Theme-specific custom animations */
@keyframes themeEntrance { … }

/* LAYER 5: Responsive overrides */
@media (max-width: 767px) { … }
```

### 6.2 CSS Size Budget

| Layer | Estimated Size | Notes |
|---|---|---|
| Tokens | ~2KB | Generated from theme.json |
| Reset + Base | ~3KB | Shared, minified |
| Component styles | ~8–15KB | Theme-specific, varies by complexity |
| Animations | ~2–4KB | Shared presets + theme-specific |
| Responsive | ~2–4KB | Theme-specific |
| **Total** | **~15–25KB** per theme | vs ~30–60KB per current monolith |

### 6.3 CSS Methodology

- Simple class naming (`.section`, `.card`, `.btn`) scoped by component context
- **No hardcoded values** in component styles — always `var(--*)`
- Every theme has a `style.css` that imports shared base via the build system
- Shared CSS files are in `platform/css/`, theme-specific in `themes/<name>/`

---

## 7. ANIMATION ARCHITECTURE

### 7.1 Animation Presets

Defined in `platform/css/animations.css` and selectable via `theme.json` → `animations.preset`:

| Preset | Entrance | Hover | Scroll Reveal | Background |
|---|---|---|---|---|
| **premium** | `fade-up` | `lift` | `staggered` | Gradient orb |
| **terminal** | `typewriter` | `glow` | `fade-in` | Beam sweep |
| **cyberpunk** | `slide-up` | `neon-pulse` | `slide-reveal` | Grid + scanline |
| **glass** | `scale-in` | `glass-shine` | `fade-up-subtle` | Frost blur |
| **minimal** | `fade-in` | `color-shift` | `fade` | Static |
| **experimental** | `morph` | `ripple` | `parallax` | Particle canvas |

### 7.2 Theme-to-Preset Mapping

```jsonc
// themes/<name>/theme.json
{
  "animations": {
    "preset": "premium",
    "entrance": "fade-up",
    "hover": "lift",
    "scroll-reveal": "staggered"
  }
}
```

The build system adds the corresponding CSS classes to each component.

### 7.3 Reduced Motion

All presets respect `prefers-reduced-motion: reduce` via:

```css
@media (prefers-reduced-motion: reduce) {
  .preset-fade-up,
  .preset-slide-up { animation: none; opacity: 1; transform: none; }
  .reveal-staggered,
  .reveal-fade { opacity: 1; transform: none; transition: none; }
}
```

---

## 8. JAVASCRIPT ARCHITECTURE

### 8.1 Module Structure

```
platform/js/
├── main.js            # Orchestrator — wires up all modules
├── router.js          # Scroll-to-section, hash handling
├── scroll-reveal.js   # IntersectionObserver for reveals
├── mobile-nav.js      # Hamburger menu behavior
├── progress-bar.js    # Scroll progress indicator
├── theme-loader.js    # Injects theme tokens as CSS custom properties
└── utils.js           # debounce(), throttle(), helpers
```

### 8.2 Module Sizes

| Module | Lines | Theme-Overridable? |
|---|---|---|
| `main.js` | ~20 | No |
| `router.js` | ~50 | No |
| `scroll-reveal.js` | ~40 | No (threshold in theme.json) |
| `mobile-nav.js` | ~60 | No |
| `progress-bar.js` | ~15 | No |
| `theme-loader.js` | ~30 | No |
| `utils.js` | ~30 | No |

### 8.3 Loading Order

```html
<script>
  // Inline: theme tokens (generated by build)
  window.__THEME_TOKENS__ = { ... };
</script>
<script defer src="platform/js/utils.js"></script>
<script defer src="platform/js/theme-loader.js"></script>
<script defer src="platform/js/scroll-reveal.js"></script>
<script defer src="platform/js/mobile-nav.js"></script>
<script defer src="platform/js/progress-bar.js"></script>
<script defer src="platform/js/router.js"></script>
<script defer src="themes/premium/script.js"></script>  <!-- optional -->
<script defer src="platform/js/main.js"></script>
```

---

## 9. BUILD SYSTEM

### 9.1 Build Pipeline

```
Raw Source                              Built Output

platform/data.json  ─┐
                     ├──> inject-data.js ──> HTML with all {{vars}} resolved
platform/components/*.html ─┘

platform/tokens/core.json ─┐
                           ├──> inject-theme.js ──> CSS custom properties
themes/<name>/theme.json ─┘

themes/<name>/style.css ────> included as <style> block
platform/css/reset.css ─────> included
platform/css/base.css ──────> included
platform/css/animations.css ──> included (selected preset only)

themes/<name>/script.js ────> included as deferred <script>

                           ┌─────────────────────┐
                           │  dist/v<X>-<name>/   │
                           │  └── index.html      │  ← complete static page
                           └─────────────────────┘
```

### 9.2 Build Sequence (`scripts/build-all.sh`)

```
1. Read data.json
2. For each theme in themes/*/:
   a. Read theme.json
   b. Inject theme tokens into component templates
   c. Inject data.json content into component templates
   d. Concatenate CSS (reset + base + animations + theme/style.css)
   e. Concatenate JS (shared modules + theme/script.js)
   f. Add SEO metadata to <head>
   g. Write dist/v<N>-<name>/index.html
   h. Minify output (optional: --minify flag)
3. Generate dist/index.html (updated splash router)
4. Generate dist/sitemap.xml
```

### 9.3 Development Server (`scripts/dev-server.sh`)

- Watches `platform/` and `themes/` for changes
- Rebuilds the current theme on file change
- Serves `dist/` on `http://localhost:4000`
- Live reload via injected script

---

## 10. VERSION STRATEGY

### 10.1 Version Naming

| Directory | Version | Theme | Display Name |
|---|---|---|---|
| `dist/v9-premium/` | 9 | premium | Premium |
| `dist/v10-ai/` | 10 | ai | AI-Inspired |
| `dist/v11-cyberpunk/` | 11 | cyberpunk | Cyberpunk |
| `dist/v12-glass/` | 12 | glass | Glass |
| `dist/v13-experimental/` | 13 | experimental | Experimental |

### 10.2 Creating a New Theme

```bash
./scripts/new-theme.sh my-theme "My Theme" 14
```

Then edit just three files:
1. `themes/my-theme/theme.json` — colors, fonts, layout
2. `themes/my-theme/style.css` — component styling
3. `themes/my-theme/meta.json` — metadata

**Total effort for a new theme**: ~2–5 hours (using existing components and presets)

### 10.3 What Makes Each Version Distinct

| Aspect | Premium (V9) | AI (V10) | Cyberpunk (V11) | Glass (V12) |
|---|---|---|---|---|
| **Background** | Deep charcoal | Near-black indigo | Pure black + neon | Dark with frosted overlays |
| **Accent** | Cyan–violet | Cyan–purple | Magenta–cyan | White–transparent |
| **Font** | Space Grotesk | Syne | Orbitron | Inter |
| **Hero** | Split with bento | Terminal window | Holographic projection | Centered glass card |
| **Cards** | Floating with shadow | Bordered, glowing | Broken grid, jagged edges | Frosted glass backdrop |
| **Animations** | Fade-up, lift | Fade-in, glow | Slide-up, neon pulse | Scale-in, glass shine |
| **Background** | Gradient orb | Grid + beam sweep | Animated circuit lines | CSS frosted gradient |
| **Mood** | Premium, editorial | Technical, intelligent | Edgy, futuristic | Clean, modern |

### 10.4 Splash Router

The `dist/index.html` splash page is auto-generated with cards for every available theme (both existing and new):

```
┌───────────────────────────────────────────────┐
│  Rama Krishna Ketha                            │
│  Select a portfolio experience:                │
│                                                │
│  [v8 Legacy] [v9 Premium] [v10 AI] [v11 Cyber]│
│  [v12 Glass]                                   │
│                                                │
│  Also available: [v1] [v2] [v5] [v6] [v7]     │
│  [creative]                                    │
└───────────────────────────────────────────────┘
```

---

## 11. SEO ARCHITECTURE

### 11.1 Shared SEO Metadata

All SEO lives in `data.json.seo` and is injected into every theme's `<head>`:

```html
<title>{{seo.title}}</title>
<meta name="description" content="{{seo.description}}">
<meta property="og:title" content="{{seo.title}}">
<meta property="og:description" content="{{seo.description}}">
<meta property="og:image" content="{{seo.ogImage}}">
<meta property="og:url" content="{{seo.url}}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{{seo.url}}">
```

Plus JSON-LD structured data (Person schema).

### 11.2 SEO Strategy

- **Canonical URL** always points to the root domain
- Theme pages can be `noindex` to avoid duplicate content penalties
- The main splash page is indexed; themes are discoverable via direct links
- Structured data (JSON-LD) is consistent across all themes

---

## 12. ACCESSIBILITY STRATEGY

### 12.1 Shared Accessibility Layer

Every theme inherits from shared `base.css`:

- Skip link (visible on focus)
- `:focus-visible` outlines using `--accent-cyan`
- Semantic HTML5 landmarks (`<nav>`, `<main>`, `<section>`, `<footer>`)
- `aria-current="true"` on active nav links
- `aria-label` on icon-only social links
- `aria-hidden="true"` on decorative backgrounds

### 12.2 Theme-Specific Requirements

Themes must not:
- Remove focus indicators
- Change tab order
- Make interactive elements unreachable by keyboard
- Use color combinations that fail WCAG AA (4.5:1 minimum contrast)

Themes can:
- Choose their own focus-ring color (must meet contrast minimums)
- Add custom cursor only if native cursor remains functional (prefer not)
- Add custom animations only if reduced motion is respected

### 12.3 Audit Checklist (Every Theme)

- [ ] Skip link present and functional
- [ ] All interactive elements keyboard accessible
- [ ] `aria-current` on active nav link
- [ ] `aria-label` on icon-only links
- [ ] `aria-hidden` on decorative elements
- [ ] `prefers-reduced-motion` respected
- [ ] Color contrast ≥ 4.5:1
- [ ] Semantic landmarks present
- [ ] Heading hierarchy correct (`h1` → `h2` → `h3`)

---

## 13. PERFORMANCE STRATEGY

### 13.1 Budget

| Metric | Target | Method |
|---|---|---|
| Page weight | < 100KB | No frameworks, minimal JS, optimized CSS |
| Requests | < 10 | Fonts + images + 1 HTML file |
| LCP | < 1.5s | Inline critical CSS, preconnect to fonts |
| TBT | < 50ms | No canvas, deferred JS |
| CLS | < 0.05 | Explicit image dimensions |
| Lighthouse | ≥ 95 | Architecture designed for it |

### 13.2 Decisions

| Decision | Impact |
|---|---|
| No JS framework | 0 JS overhead |
| No canvas background | 0 GPU/CPU cost for effects |
| Inline critical CSS | FCP without CSS file load |
| Deferred JS | Scripts load after paint |
| Shared images | Browser caches across themes |
| Static HTML | Zero server cost, CDN-cached |

### 13.3 Image Optimization

The build pipeline generates WebP versions alongside original JPEGs:

```html
<picture>
  <source srcset="{{image}}.webp" type="image/webp">
  <img src="{{image}}" alt="{{alt}}" loading="lazy" width="800" height="450">
</picture>
```

---

## 14. DEPLOYMENT STRATEGY

### 14.1 Deployment

The `dist/` directory is the deployment root. Options:

**Manual**: `./scripts/build-all.sh` → copy `dist/` to GitHub Pages / Netlify / Vercel

**CI/CD** (optional):
```yaml
# .github/workflows/deploy.yml
name: Deploy Portfolio
on:
  push: { branches: [main] }
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: ./scripts/build-all.sh
      - uses: peaceiris/actions-gh-pages@v3
        with:
          publish_dir: ./dist
```

### 14.2 URL Structure

| Page | URL |
|---|---|
| Splash | `https://rama-l7.github.io/` |
| Premium (V9) | `https://rama-l7.github.io/v9-premium/` |
| AI (V10) | `https://rama-l7.github.io/v10-ai/` |

---

## 15. MAINTAINABILITY

### The "Edit Once" Guarantee

| Action | File to Edit | Versions Affected |
|---|---|---|
| Add a project | `data.json` → `projects[]` | ALL themes |
| Update experience | `data.json` → `experience[]` | ALL themes |
| Add a certification | `data.json` → `certifications[]` | ALL themes |
| Update bio | `data.json` → `person.aboutParagraphs` | ALL themes |
| Change social links | `data.json` → `social` | ALL themes |
| Update SEO | `data.json` → `seo` | ALL themes |
| Fix a CSS bug | Theme's `style.css` | ONE theme |
| Add a new component | `components/*.html` + CSS | Themes that opt in |
| Change shared CSS | `platform/css/*.css` | ALL themes |
| Change animation preset | Theme's `theme.json` | ONE theme |
| Add new theme | `./scripts/new-theme.sh` | No existing file changed |

---

## 16. IMPLEMENTATION ROADMAP

### Phase 1 — Foundation (Week 1)

| Task | Deliverable | Hours |
|---|---|---|
| Create `platform/` directory structure | All folders in place | 1 |
| Write `platform/tokens/core.json` | Base token system | 1 |
| Write `platform/css/reset.css` + `base.css` | Shared base styling | 2 |
| Write all `platform/js/*.js` modules | Shared JS library | 2 |
| Create `scripts/new-theme.sh` | Theme scaffold script | 1 |
| Set up `scripts/dev-server.sh` | Development server | 1 |

### Phase 2 — Shared Components (Week 1–2)

| Task | Deliverable | Hours |
|---|---|---|
| Write `platform/lib/inject-data.js` | Template rendering engine | 2 |
| Write `platform/lib/inject-theme.js` | Token CSS injection | 1 |
| Write all `platform/components/*.html` (12 partials) | All component templates | 4 |
| Write all `platform/sections/*.css` (10 files) | Section-level CSS | 3 |
| Create `scripts/build-theme.sh` | Single-theme build | 1 |

### Phase 3 — Shared Content (Week 2)

| Task | Deliverable | Hours |
|---|---|---|
| Write `platform/data.json` | Complete content data | 2 |
| Verify every component resolves every variable | All `{{vars}}` work | 1 |
| Build `scripts/update-data.sh` | Content-only rebuild | 1 |

### Phase 4 — Theme Engine (Week 2–3)

| Task | Deliverable | Hours |
|---|---|---|
| Create `themes/_template/` | Theme starter template | 1 |
| Build `scripts/build-all.sh` | Full multi-theme build | 2 |
| Create `dist/` deployment structure | Output directory | 1 |
| Write `platform/js/theme-loader.js` | Runtime token injection | 1 |

### Phase 5 — Version 9: Premium (Week 3–4)

| Task | Deliverable | Hours |
|---|---|---|
| Create `themes/premium/theme.json` | Token overrides, layout choices | 1 |
| Write `themes/premium/style.css` | Full component styling | 6–8 |
| Build with `./scripts/build-theme.sh premium` | `dist/v9-premium/index.html` | 1 |
| Test all content sections render correctly | Verification | 2 |

### Phase 6 — Version 10: AI (Week 4–5)

| Task | Deliverable | Hours |
|---|---|---|
| Create `themes/ai/theme.json` | Different tokens, fonts, layout | 1 |
| Write `themes/ai/style.css` | Terminal/tech aesthetic | 4–6 |
| Choose different animation preset | Distinct motion profile | 1 |
| Build | `dist/v10-ai/index.html` | 1 |

### Phase 7 — Version 11: Cyberpunk (Week 5–6)

| Task | Deliverable | Hours |
|---|---|---|
| Create `themes/cyberpunk/theme.json` | Neon palette, edgy fonts | 1 |
| Write `themes/cyberpunk/style.css` | Broken grid, glow effects | 4–6 |
| Choose cyberpunk animation preset | Neon pulse, slide-up | 1 |
| Build | `dist/v11-cyberpunk/index.html` | 1 |

### Phase 8 — Future Versions (Ongoing)

| Version | Theme | When |
|---|---|---|
| V12 | Glass | After V11 ships |
| V13 | Experimental | After V12 ships |
| V14+ | Corporate, Minimal, etc. | As needed |

---

## 17. RISK ASSESSMENT

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Build system too complex | Medium | Medium | Shell + Node.js only. No Docker, no Webpack |
| Template engine too simple | Low | Medium | Start with <100-line custom engine; upgrade to Handlebars if needed |
| Theme token bleed | Low | Low | One theme folder never reads another |
| Content model changes | Medium | Low | JSON is schema-less; migrates easily |
| Existing portfolio confusion | Low | High | Existing files never touched |
| Browser support | Low | Low | Graceful degradation for backdrop-filter, etc. |

---

## 18. COMPARISON: CURRENT vs NEW ARCHITECTURE

| Dimension | Current Portfolio | New Platform |
|---|---|---|
| **Content duplication** | 100% — every version hardcodes everything | 0% — one `data.json` |
| **CSS duplication** | 100% — every version defines all styles | Minimal — shared base + theme overrides |
| **JS duplication** | 100% — scroll, nav, progress in every file | 0% — shared modules |
| **Add a project** | Edit 8 HTML files | Edit 1 JSON file |
| **New theme effort** | 8–20 hours from scratch | 2–5 hours from template |
| **Existing versions** | Untouched | Untouched |
| **Build step** | None | Simple shell script |
| **Deployment** | Manual file copy | One command → output ready |
| **Skills needed** | HTML/CSS/JS | HTML/CSS/JS + basic Node.js + shell |

---

## 19. APPENDIX

### 19.1 Quickstart

```bash
# 1. Create a new theme from template
./scripts/new-theme.sh my-theme "My Theme" 14

# 2. Edit the theme's identity
vim themes/my-theme/theme.json

# 3. Add your styles
vim themes/my-theme/style.css

# 4. Build everything
./scripts/build-all.sh

# 5. Open the result
open dist/v14-my-theme/index.html
```

### 19.2 Key Files Reference

| File | Purpose |
|---|---|
| `platform/data.json` | ALL content — edit this, rebuild, everything updates |
| `platform/tokens/core.json` | Base design tokens every theme inherits |
| `themes/<name>/theme.json` | Per-theme token overrides, fonts, layout |
| `themes/<name>/style.css` | Per-theme component styles |
| `platform/components/*.html` | Reusable HTML partials with `{{variable}}` slots |
| `platform/lib/build.js` | Build orchestrator |
| `scripts/build-all.sh` | Build all themes at once |

### 19.3 Design Principles Checklist

- [ ] Content and presentation are fully decoupled
- [ ] One theme cannot affect another theme
- [ ] All themes share the same content source
- [ ] Adding a new theme does not require modifying existing files
- [ ] Every existing portfolio file remains untouched
- [ ] Build output is fully static (no server required)
- [ ] Deployment is a file copy operation
- [ ] A non-technical person can edit content (readable JSON)
- [ ] Adding a project updates every theme automatically

---

*End of Architecture Document. This defines the structural foundation for building and maintaining multiple premium portfolio versions efficiently, with zero content duplication and zero changes to existing portfolio files.*
