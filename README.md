# Rama Krishna Ketha — VLSI Physical Design & AI Systems Portfolio

Personal engineering portfolio showcasing work across **AI evaluation & multi-agent workflows**, **LLM benchmark harnesses**, **VLSI ASIC physical design (RTL-to-GDSII)**, and **RISC-V SoC silicon integration**.

- **Live Portfolio:** [rama-l7.github.io/portfolio](https://rama-l7.github.io/portfolio/) ([Magic UI Edition](https://rama-l7.github.io/portfolio/portfolio-magicui.html) · [Brittany v4 Edition](https://rama-l7.github.io/portfolio/portfolio-brittany-v4.html))
- **GitHub:** [github.com/RAMA-L7](https://github.com/RAMA-L7)
- **LinkedIn:** [linkedin.com/in/rama-krishna-ketha-aa17751b9](https://www.linkedin.com/in/rama-krishna-ketha-aa17751b9)
- **Medium:** [@ramasketha14093](https://medium.com/@ramasketha14093) — *From RTL to Reality*
- **Email:** [ramasketha14093@gmail.com](mailto:ramasketha14093@gmail.com)

---

## Featured Silicon & Open-Source EDA Projects

| Project | Focus | Links |
| :--- | :--- | :--- |
| **Home-Automation-SoC** | Low-power residential RISC-V RV32IM SoC in SystemVerilog (16 KiB ROM, 32 KiB TCM, 128 KiB SRAM across 80 Sky130 macros, AXI4-Lite, +1.83 ns Synth WNS) | [Source](https://github.com/RAMA-L7/Home-Automation-SoC) · [Live 3D Die Viewer](https://rama-l7.github.io/Home-Automation-SoC/docs/figures/chip-3d-viewer/) |
| **vlsi-pd-staff-engineer** | Deterministic 15-stage Sky130 HD RTL-to-GDSII regression runner with Yosys/EQY equivalence, KLayout DRC/LVS, and SHA-256 GateController (324 pytest PASS) | [Source](https://github.com/RAMA-L7/vlsi-pd-staff-engineer) |
| **SattvaRoute** | Evidence-driven OpenROAD/ORFS failure diagnosis and rollback recovery with hash-bound diffs, human approval gates, and OpenSTA verification | [Source](https://github.com/RAMA-L7/SattvaRoute) |
| **Ṛta — Constraint Intelligence** | Deterministic offline SDC linter, generator, converter, and diff engine (119 rules, 1,200+ tests, zero LLM) | [Source](https://github.com/RAMA-L7/rta-constraint-intelligence) · [Live App](https://rta-constraint-intelligence-294wudzqxdnhluyqk6eskp.streamlit.app/) · [PyPI](https://pypi.org/project/rta-constraint-intelligence/) |
| **UPF Insight** | Deterministic IEEE 1801 (UPF) power-intent analyzer with 77 rules, cross-file scope modeling, CI gate, and MCP server | [Source](https://github.com/RAMA-L7/upf-insight) |
| **VLSI Hub** | Client-side EDA intelligence platform for OpenROAD/timing logs, run comparison, and QoR trends | [Source](https://github.com/RAMA-L7/vlsi-hub) · [Live Demo](https://vlsi-hub.vercel.app) |
| **SDC Tools** | Python/Streamlit SDC constraint validator and generator with native `.sdc` export | [Source](https://github.com/RAMA-L7/sdc-tools) · [Live App](https://sdc-tools-8mxtuhwy5myvejdcmpuwbp.streamlit.app) |

---

## Background & Experience

- **Hardware Engineer (Contract) · NVIDIA** (Apr 2026 – Present) — VLSI physical design and structural/timing quality deliverables.
- **Engineering Design Specialist · Turing** (Apr 2026 – Present) — Dockerized Yosys/OpenSTA/OpenROAD Sky130 RTL-to-GDSII evaluation harnesses and Verilog optimization tasks.
- **AI Evaluator (Top 1% Performer) · Deccan AI Experts** (Nov 2025 – Present) — RLHF preference ranking, reasoning verification, and benchmark quality assurance.
- **Design Engineer Trainee · DPIIND** (May 2023 – Dec 2024) — Hands-on ASIC physical design training across synthesis, floorplanning, CTS, routing, and STA.

---

## Portfolio Architecture & Variants

The entry page ([`index.html`](index.html)) uses a non-repeating `localStorage` rotation pool (`rk_pool_v2`) that loads a fresh portfolio design on each visit across all **11 active variants**:

- **Newest Editions:** [`portfolio-magicui.html`](portfolio-magicui.html) (editorial Magic UI edition) · [`portfolio-brittany-v4.html`](portfolio-brittany-v4.html) (engineering dark-navy v4 edition)
- **Classic Editions:** [`portfolio-v1.html`](portfolio-v1.html), [`portfolio-v2.html`](portfolio-v2.html), [`portfolio-v5.html`](portfolio-v5.html), [`portfolio-v6.html`](portfolio-v6.html), [`portfolio-v7.html`](portfolio-v7.html), [`portfolio-v8.html`](portfolio-v8.html), [`portfolio-v10.html`](portfolio-v10.html), [`portfolio-v10.1.html`](portfolio-v10.1.html), [`portfolio-v11.html`](portfolio-v11.html)
- **Additional Archived Variants:** [`portfolio-v3.html`](portfolio-v3.html) · [`portfolio-creative.html`](portfolio-creative.html)

See [`PORTFOLIO_PLATFORM_ARCHITECTURE.md`](PORTFOLIO_PLATFORM_ARCHITECTURE.md) for theme token and component architecture notes.

---

## AI & Search Discovery

To make project architecture, verification metrics, and links immediately legible to AI search engines and autonomous browsing agents without requiring client-side JavaScript:

- [`llms.txt`](https://rama-l7.github.io/portfolio/llms.txt) — Concise Markdown summary following the `llmstxt.org` specification
- [`llms-full.txt`](https://rama-l7.github.io/portfolio/llms-full.txt) — Full structured dossier of experience, projects, and signoff metrics
- [`sitemap.xml`](https://rama-l7.github.io/portfolio/sitemap.xml) & [`robots.txt`](https://rama-l7.github.io/portfolio/robots.txt) — Explicit crawler allowlist (`OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Googlebot`, `Google-Extended`)
- **Schema.org JSON-LD** — Embedded `Person`, `ItemList`, `SoftwareSourceCode`, and `sameAs` identity graph across [`index.html`](index.html) and all portfolio variants
