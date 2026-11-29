# AZI Cosmetics — Figma Design Specification

**Figma file:** https://www.figma.com/design/rrdGOVdn7FBKfQRKAX0pym

The file was **built through the Figma MCP server** (`use_figma` write tool, Figma Plugin API). Everything below already exists in the file. This document records how it is built, so it can be checked or rebuilt by hand.

Node IDs: Original Design → Desktop `3:26`, Mobile `3:272`, Components `2:2`, Images `1:16` · Improved Design → Desktop `6:364`, Mobile `7:1072`, Mobile Menu `7:1338`, Components `5:280`.

There are two parts:

- **Part A: Original design (v1).** Build this first, then run the first code generation.
- **Part B: Improved design (v2).** Make these changes on a duplicate page, then run the second code generation.

Keep both on separate pages in one file so you can screenshot each one:
`Page 1 — Original Design` and `Page 2 — Improved Design`.

---

## 0. File setup

1. Go to figma.com, then **New design file**. Name it `AZI Cosmetics — Lab 10`.
2. Rename the first page to `Original Design` (double-click the page name).
3. Fonts: **Lora** (headings) and **Inter** (body). Both are Google Fonts and are built into Figma.
4. Images: export the SVGs from the project's `assets/` folder and drag them into Figma, or use your own product photos at the same sizes.

---

## PART A: ORIGINAL DESIGN (v1)

### A1. Color variables
Open the **Local variables** panel (deselect everything, then Design panel → *Local variables* → **Create collection** `AZI Colors`). Add these **Color** variables:

| Variable name | Value |
|---|---|
| `color/primary` | `#B76E79` |
| `color/background` | `#FFF9F8` |
| `color/secondary` | `#F3E5E5` |
| `color/text` | `#292323` |
| `color/muted` | `#8A7777` |
| `color/white` | `#FFFFFF` |

### A2. Text styles
Text panel → **⋯ → Create style**:

| Style | Font | Size / Line height |
|---|---|---|
| `Display` | Lora Medium | 60 / 110% |
| `H2` | Lora Medium | 40 / 120% |
| `H3` | Lora Medium | 20 / 120% |
| `Body` | Inter Regular | 16 / 160% |
| `Small` | Inter Regular | 14 / 160% |
| `Eyebrow` | Inter Medium | 13 / 160%, letter spacing 2px, UPPERCASE |

### A3. Components
Create each component (select it, then **Ctrl/Cmd + Alt + K**):

**Button** (component set with variant property `Type`):
- Auto Layout horizontal, padding 14 / 32, radius 30, text `Body`.
- Variants: `Type=Primary` (fill `color/primary`, white text), `Type=Outline` (1px stroke `color/primary`, primary text), `Type=Small` (fill `color/text`, padding 10 / 20, `Small` text).
- To make variants: select the first component → **Add variant** (the + icon) → change fills.

**Product Card** (component set, variant property `State` = `Default`/`Hover`):
- Auto Layout vertical, padding 16, gap 14, radius 16, fill `color/background`, width 282.
- Children: `Product Image` (250×250, radius 12) → `Product Title` (H3 18px) → `Product Price` (Body semibold, primary) → `Button` instance `Type=Small`.
- Hover variant: add drop shadow 0 / 8 / 24, 6% black.

### A4. Desktop frame: `Desktop — 1440`
Frame tool (F) → Desktop 1440. Fill `color/background`. Build these top-level frames, **in this order**, each with Auto Layout:

| Layer name | Auto Layout | Content |
|---|---|---|
| `Header` | Horizontal, space-between, padding 20 / 120, fill white | `Logo` (text "AZI Cosmetics"), `Navigation` (4 text links, gap 36), `Cart Icon` |
| `Hero Section` | Horizontal, gap 40, padding 60 / 120, fill `color/secondary` | `Hero Text` (vertical: `Eyebrow`, `Hero Title`, `Hero Description`, `Primary Button`) + `Hero Image` (580×650, radius 20) |
| `Categories Section` | Vertical, gap 40, padding 80 / 120 | `Section Title` + `Category Grid` (4 × `Category Card`: circular image 282×282 + title) |
| `Featured Products Section` | Vertical, gap 40, padding 80 / 120, fill white | `Section Title` + `Product Grid` (horizontal, gap 24, 4 × `Product Card` instances) |
| `About Section` | Horizontal, gap 60, padding 80 / 120 | `About Image` (fill container 45%) + `About Text` (title, 2 paragraphs, `Button Type=Outline`) |
| `Newsletter Section` | Vertical, center, gap 12, padding 70 / 120, fill `color/primary` | Title, text, `Newsletter Form` (input 320×48 + Button) |
| `Footer` | Horizontal, space-between, padding 60 / 120, fill `color/text` | `Footer Brand`, `Footer Contact`, `Footer Social` |

Product content (use exactly):

| Product Title | Product Price |
|---|---|
| Rose Glow Vitamin C Serum | $38.00 |
| Velvet Matte Lipstick — Dusty Rose | $24.00 |
| Hydra Silk Day Cream | $42.00 |
| Petal Mist Eau de Parfum | $68.00 |

### A5. Mobile frame: `Mobile — 390`
Duplicate the desktop frame (Ctrl/Cmd + D), rename it `Mobile — 390`, set width 390. Change `Hero Section` and `About Section` to vertical Auto Layout, hide `Navigation`, and set the grids to 2 columns (wrap). Padding becomes 20.

> These are the original first-pass choices. Gaps such as no mobile menu, no fixed product-title height and no spacing variables are left in **on purpose as they would be in a real first draft**. Part B fixes them, based on the problems found in the first generated website.

✅ Screenshot this page: `screenshots/original-figma-design.png` (select the Desktop frame → right panel **Export** → PNG 1x).

---

## PART B: IMPROVED DESIGN (v2)

Right-click the `Original Design` page → **Duplicate**, then rename the copy `Improved Design`. Make these changes. Each one comes from a problem found in the first comparison (see REPORT.md, Section 8).

### B1. Add spacing, radius and typography variables
In a new collection `AZI Tokens` with two **modes** (`Desktop`, `Mobile`), add **Number** variables:

| Variable | Value | | Variable | Value |
|---|---|---|---|---|
| `space/4` | 4 | | `radius/sm` | 8 |
| `space/8` | 8 | | `radius/md` | 16 |
| `space/12` | 12 | | `radius/lg` | 24 |
| `space/16` | 16 | | `radius/pill` | 999 |
| `space/24` | 24 | | `section/padding` | 96 (Desktop) / 64 (Mobile) |
| `space/32` | 32 | | `container/width` | 1200 |
| `space/48` | 48 | | `page/padding-x` | 120 / 24 |
| `space/64` | 64 | | | |
| `space/96` | 96 | | | |

Also add the color `color/primary-dark` = `#9E5A65` (hover). Then **bind** every padding, gap and corner radius to these variables: click the field, then the variable icon, then pick the token.
*Why: v1 had three different section paddings (60, 70, 80). Bound tokens make that impossible.*

Typography variables (same collection): `font-size/display` 64 / 40, `font-size/h2` 40 / 30, `font-size/h3` 20 / 17, `font-size/body` 16, `font-size/small` 14, `font-size/caption` 12 (Desktop / Mobile), and String variables `font-family/heading` = Lora, `font-family/body` = Inter.

New text styles `Improved/Display`, `Improved/H2`, `Improved/H3`, `Improved/Body`, `Improved/Small`, `Improved/Caption` (Inter Semi Bold, letter spacing 16%, uppercase). Their **font size and font family are bound to the variables above**, so a frame in Mobile mode gets the mobile sizes automatically.

### B2. Rename layers using a BEM-like pattern
Use names that match CSS classes, so the AI can map layers to code directly:

```
Header
 ├─ Logo
 ├─ Navigation        → Nav Link ×4
 └─ Header Actions    → Cart Button (→ Cart Icon, Cart Badge), Menu Toggle
Hero Section
 ├─ Hero Content      → Eyebrow, Hero Title, Hero Description, Hero Actions (Primary Button, Outline Button)
 └─ Hero Image
Categories Section    → Section Header (Eyebrow, Section Title), Category Grid → Category Card ×4
Featured Products Section → Section Header (+ Section Text), Product Grid → Product Card ×4
About Section         → About Image, About Content (Eyebrow, About Title, About Text ×2, Stats → Stat Item ×3)
Newsletter Section    → Newsletter Title, Newsletter Text, Newsletter Form (Email Input, Subscribe Button), Form Message
Footer                → Footer Grid (Footer Brand, Footer Shop, Footer Contact, Footer Social), Footer Bottom
```
Remove all `Frame 12`, `Group 5`, `Rectangle 3` names. Each must have a meaningful name.

### B3. Improve the components

**Button**: change to two variant properties:
- `Type` = `Primary` / `Outline` / `Dark`
- `Size` = `Large` (height 48, padding-x 32) / `Small` (height 40, padding-x 24)
- `State` = `Default` / `Hover` (Primary hover uses `color/primary-dark`; Outline hover gets filled)
- Fixed **height** (not padding) so every button is the same height.
- Full width: set the instance to **Fill container** (used for the card button and the mobile form). This maps to `.button--full`.

**Product Card**: rebuild it:
- Vertical Auto Layout, padding `space/16`, gap `space/8`, fill **white**, 1px stroke `color/secondary`, radius `radius/md`.
- Structure: `Product Media` (Auto Layout with **absolute-positioned** `Product Badge`) → `Product Category` (Caption) → `Product Title` → **`Product Footer`**.
- `Product Footer` contains `Product Price` + `Button (Dark, Small, Full width)`. Set the gap between `Product Title` and `Product Footer` to **Auto** (or set the card height to Fill and the footer to bottom alignment). The buttons then line up even when a title wraps to two lines. *This fixes the 29px button misalignment in v1.*
- Variant properties `Badge` = `None` / `Bestseller` / `New`, `Size` = `Desktop` (282×460) / `Mobile` (165×330) and `State` = `Default` / `Hover` (12 variants).
- Text/instance-swap properties: `Category`, `Title`, `Price`, `Image`.
- `Product Image` aspect ratio locked 1:1.

**Category Card** (new component, variants `Size` = Desktop/Mobile × `State` = Default/Hover): vertical Auto Layout, padding 24 (12 on Mobile), white fill, radius 16; `Category Image` (square, radius 16, no extra circular mask, which removes v1's double ring), `Category Title`, `Category Count` ("24 products").

**Cart Button** (new component): 44×44 frame, `Cart Icon` = shopping **bag** icon (v1's icon looked like a trash can), `Cart Badge` = Auto Layout, center/center alignment, min-width 18, hug. Variant `Count` = `Empty` (badge hidden) / `Filled`.

**Menu Toggle** (new component): 44×44, three 22×1.6 lines, variant `Open` = `False` / `True` (X shape).

**Input** (new component): height 48, radius pill, padding-x 24, plus a hidden-label note in the layer description: "label: Email address".

### B4. Section-level changes
- `Header`: height 76, white at 92% opacity, bottom border `color/secondary`. Mark it **Fixed when scrolling** (Prototype panel → Position: Sticky) so code generation makes it sticky.
- `Hero Section`: two equal columns, gap 64. Add the second button (Outline, "Our Story"). Lock `Hero Image` to an 8:9 ratio.
- Every section gets a `Section Header` instance (Eyebrow + Title + optional text), centred, max-width 560, bottom margin 48.
- `About Section`: columns 5:7, image locked to 4:5 with max height 520. Add the `Stats` row. *This fixes the v1 image being twice the text height.*
- `Footer`: four columns (2 : 1 : 1.4 : 1), add a `Footer Shop` column and a divider line above `Footer Bottom`.

### B5. Mobile frame `Mobile — 390` (rebuild properly)
- `Header`: height 64, hide `Navigation`, show `Menu Toggle`. Add a separate frame `Mobile Menu — Open` showing the dropdown nav. *v1 had no mobile navigation at all.*
- `Hero Section`: vertical, **Hero Image first** (ratio 4:3), then content. *In v1 the image disappeared on mobile.*
- Grids: 2 columns, gap 12. Card padding 12.
- Section padding: the frame uses the **Mobile mode** of the `AZI Tokens` collection, so `section/padding` becomes 64, `page/padding-x` 24 and the font sizes shrink automatically.
- `Newsletter Form`: vertical, input and button both **Fill container**, height 48.
- `Footer Grid`: one column, gap 32.

### B6. Annotate for the AI
Select the Product Card component and write in its **description**: "Reusable card. Footer is pinned to the bottom so buttons align." Do the same for Button and Cart Button. Figma MCP passes component descriptions to the AI.

✅ Screenshot: `screenshots/improved-figma-design.png`.

---

## Final checklist inside Figma
- [ ] Two pages: Original Design and Improved Design
- [ ] Desktop 1440 + Mobile 390 frames on each page
- [ ] Color + number variables, text styles
- [ ] Button, Product Card, Category Card, Cart Button, Menu Toggle, Input components with variants
- [ ] Auto Layout on every section, card and button
- [ ] No default layer names left (`Frame`, `Group`, `Rectangle`)
- [ ] Share → **Copy link**. You need this link for the submission and for MCP.
