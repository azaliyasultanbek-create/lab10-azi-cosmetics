# Figma MCP evidence: improved design

- **Tools:** `get_variable_defs` (node `6:364`, Desktop — 1440) and `get_design_context` (node `6:496`, Featured Products Section)
- **File:** AZI Cosmetics — Lab 10 · page "Improved Design"
- **Date:** 2026-11-29

## `get_variable_defs`: variables returned (real response, abridged)

```
color/primary #b76e79 · color/background #fff9f8 · color/secondary #f3e5e5 · color/text #292323
color/muted #8a7777 · color/white #ffffff
space/4 4 · space/8 8 · space/12 12 · space/16 16 · space/24 24 · space/32 32 · space/48 48 · space/64 64
section/padding 96 · page/padding-x 120
radius/sm 8 · radius/md 16 · radius/lg 24 · radius/pill 999
font-family/heading Lora · font-family/body Inter
font-size/display 64 · font-size/h2 40 · font-size/h3 20 · font-size/body 16 · font-size/small 14 · font-size/caption 12
Improved/Display  Font(family: font-family/heading, Medium, size: font-size/display, lineHeight 1.1)
Improved/H2       Font(family: font-family/heading, Medium, size: font-size/h2, lineHeight 1.2)
Improved/Caption  Font(family: font-family/body, Semi Bold, size: font-size/caption, letterSpacing 16%)
…
```
The `AZI Tokens` collection also has a **Mobile** mode (section/padding 64, page/padding-x 24, font-size/display 40, h2 30, h3 17). The Mobile — 390 frame uses that mode.

## `get_design_context`: what changed compared with the original design

| Aspect | Original design (01-original-design-context.md) | Improved design (this response) |
|---|---|---|
| Spacing | raw numbers `py-[60px]`, `py-[70px]`, `py-[80px]` | `py-[var(--section/padding,96px)]`, `gap-[var(--space/24,24px)]` |
| Radius | `rounded-[16px]`, `rounded-[30px]` | `rounded-[var(--radius/md,16px)]`, `rounded-[var(--radius/pill,999px)]` |
| Font sizes | `text-[40px]` | `text-[length:var(--font-size/h2,40px)]` |
| Product Card | children stacked with `gap-[14px]` | `flex-col justify-between h-[460px]` → **Product Info** on top, **Product Footer** pinned to the bottom |
| Button inside card | fixed width | `w-full`, fixed `h-[40px]` |
| Product image | `size-[250px]` | `w-full h-[248px]` (1:1, fills the card) |
| Badge | — | `absolute left-[12px] top-[12px]` "Bestseller"/"New" from the `Badge` variant |
| Component docs | short ("Original button. Variants: …") | full descriptions incl. code hints, e.g. *"Product Footer … pinned to the BOTTOM via space-between, so buttons align … Code: .product-card__footer { margin-top: auto }"* |
| Layer names | some unnamed (`Frame 1`, `Group 5`, `Rectangle 7`) | every layer named (`Product Info`, `Product Media`, `Product Badge`, `Product Footer` …) |

Components returned by MCP for this section: `Button` (props `type`, `size`, `state`, `label`), `SectionHeader` (props `eyebrow`, `title`, `text`, `showText`), Product Card variants.
