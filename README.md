# AZI Cosmetics — Lab 10: UI/UX Design-to-Code with Figma MCP and VS Code

A responsive landing page for **AZI Cosmetics**, a modern, minimal beauty e-commerce brand. It was made for University Lab 10 to study how the quality of a Figma design affects AI-generated code.

**Figma file:** https://www.figma.com/design/rrdGOVdn7FBKfQRKAX0pym (pages *Original Design* and *Improved Design*)

The repository keeps **two generated versions**:

| Version | Location | Built from |
|---|---|---|
| v1: first generation | [`versions/v1/`](versions/v1/) | Figma page *Original Design* (first-pass design) |
| v2: final generation | project root (`index.html`) | Figma page *Improved Design* (tokens with Desktop/Mobile modes, components with variants, Auto Layout, clear layer names) |

Result: the mean difference between design and code per section fell from **13.7 px → 6.1 px** (desktop) and from **106 px → 7.4 px** (mobile). See [REPORT.md](REPORT.md).

![Final website: desktop](screenshots/final-generated-website.png)

## Features
- Sticky header with logo, navigation and a shopping bag with a live item counter
- Hero section with headline, description and two call-to-action buttons
- Category cards (Skincare, Makeup, Fragrance, Hair Care)
- Featured products rendered from one reusable card template (`createProductCard` in `script.js`)
- About section with brand stats
- Newsletter form with email validation and an accessible status message
- Footer with shop links, contact information and social links
- Responsive layout (desktop 1440, tablet, mobile 390) with a hamburger menu on mobile
- Accessibility: semantic HTML, labelled input, `aria-expanded` menu, skip link, visible focus

## Technologies
- **HTML5** (semantic markup)
- **CSS3** (custom properties as design tokens, Grid, Flexbox, `clamp()`, media queries)
- **Vanilla JavaScript** (no libraries or build step)
- **Figma** (design, variables, components, Auto Layout)
- **Figma MCP server** (`https://mcp.figma.com/mcp`) + **VS Code / GitHub Copilot Agent mode**
- Google Fonts: Lora and Inter

## Design tokens

| Token | Value |
|---|---|
| Primary | `#B76E79` |
| Background | `#FFF9F8` |
| Secondary | `#F3E5E5` |
| Text | `#292323` |
| Muted text | `#8A7777` |
| White | `#FFFFFF` |

Spacing uses an 8 px grid (`--space-4` … `--space-96`). Every CSS variable has the same name as its Figma variable (`space/24` → `--space-24`, `font-size/h2` → `--font-size-h2`). The Figma *Mobile* variable mode is the `@media (max-width: 768px)` block that changes token values.

## Project structure
```
lab10-azi-cosmetics/
├── index.html            ← final website (v2)
├── style.css
├── script.js
├── assets/               ← SVG product, category, hero and about images
├── versions/
│   └── v1/               ← first generated website (kept for comparison)
├── figma/
│   └── FIGMA-BUILD-GUIDE.md   ← specification of the Figma file (both pages)
├── mcp-evidence/         ← real Figma MCP responses (design context, variables)
├── prompts/              ← every prompt used in the experiment
├── screenshots/          ← evidence for the report
├── REPORT.md / REPORT.pdf ← academic report
└── README.md
```

## How to run
No installation is needed.

1. Download or clone the repository:
   ```bash
   git clone https://github.com/azaliyasultanbek-create/lab10-azi-cosmetics.git
   cd lab10-azi-cosmetics
   ```
2. Open `index.html` in a browser (double-click it), **or** in VS Code right-click `index.html` → **Open with Live Server**.
3. To see the first version, open `versions/v1/index.html`.

**Live demo (GitHub Pages):** Settings → Pages → Source: `main` branch, `/ (root)` → Save. The site appears at https://azaliyasultanbek-create.github.io/lab10-azi-cosmetics/.

## Screenshots

| | First version (v1) | Final version (v2) |
|---|---|---|
| Desktop | ![v1](screenshots/first-generated-website.png) | ![v2](screenshots/final-generated-website.png) |
| Mobile | ![v1 mobile](screenshots/first-generated-website-mobile.png) | ![v2 mobile](screenshots/final-generated-website-mobile.png) |

| | Original Figma design | Improved Figma design |
|---|---|---|
| Desktop | ![orig](screenshots/original-figma-design.png) | ![impr](screenshots/improved-figma-design.png) |

## Image credits
All images in `assets/` are original SVG illustrations made for this project. You can replace them with product photos using the same file names.

## Author
Azaliya Sultanbek, group CSS3006-ENG-1. University Lab 10, 2026.
