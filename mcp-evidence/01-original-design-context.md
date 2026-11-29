# Figma MCP evidence: `get_design_context`, original design

- **Tool:** `get_design_context` (Figma MCP server, remote `https://mcp.figma.com/mcp`)
- **File:** AZI Cosmetics — Lab 10 · page "Original Design" · node `3:26` ("Desktop — 1440")
- **Date:** 2026-11-29
- **Result:** ✅ connection verified, design context returned (React + Tailwind reference code, as Figma MCP always outputs)

## What the MCP server returned (summary of the real response)

**Layer tree (data-name attributes):** Desktop — 1440 → Header (Logo, Navigation, *unnamed group with Cart Icon + Ellipse + "0"*) → Hero Section (Hero Text, Hero Image) → Categories Section (Section Title, **unnamed frame "Frame 1"** → 4 × Category Card) → Featured Products Section (Product Grid → 4 × Product Card) → About Section (About Image, About Text) → Newsletter Section (Newsletter Form → *unnamed input frame*) → Footer (*unnamed group "Group 5"* → Footer Brand, Footer Contact, Footer Social).

**Variables detected:** `color/primary #b76e79`, `color/background #fff9f8`, `color/secondary #f3e5e5`, `color/text #292323`, `color/muted #8a7777`, `color/white`. Spacing was returned only as raw numbers.

**Spacing values returned (raw, not tokens):**

| Section | Padding returned | Gap |
|---|---|---|
| Header | `px-[120px] py-[20px]` | `justify-between` |
| Hero Section | `px-[120px] py-[60px]` | `gap-[40px]` |
| Categories Section | `px-[120px] py-[80px]` | `gap-[40px]` |
| Featured Products | `px-[120px] py-[80px]` | `gap-[40px]` |
| About Section | `px-[120px] py-[80px]` | `gap-[60px]` |
| Newsletter Section | `px-[120px] py-[70px]` | `gap-[12px]` |
| Footer | `pt-[60px] pb-[20px] px-[120px]` | `gap-[40px]` |

**Components detected:** `Button` (prop `type: "Primary" | "Outline" | "Small"`, prop `label`) and `Product Card` (fixed `w-[282px]`, `gap-[14px]`, `p-[16px]`; image `size-[250px]`).

**Text styles detected:** Original/Display (Lora Medium 60/1.1), Original/H2 (Lora Medium 40/1.2), Original/H3 (Lora Medium 20/1.2), Original/Body (Inter 16/1.6), Original/Small (Inter 14/1.6), Original/Eyebrow (Inter Medium 13, tracking 2px, uppercase).

**What the MCP output did NOT contain (gaps):**
- No spacing / radius tokens (all spacing returned as raw numbers that differ between sections: 60, 70, 80)
- Hero Image and About Image returned with fixed pixel sizes (`w-[580px] h-[652.5px]`, `w-[540px] h-[604.8px]`), with no aspect-ratio rule
- Product Card children stacked with a fixed `gap-[14px]`: no rule to keep the button at the bottom
- The cart badge returned as an absolutely positioned ellipse + text inside an unnamed grid (`ml-[18px] mt-0`), not a centred badge
- No mobile navigation pattern (the mobile frame only hides the Navigation layer)
- No accessibility information for the email field (just a frame with placeholder text)
