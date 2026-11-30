# DESIGN.md: Hashfi Ronaldi Portfolio

## Design Read
Reading this as: Full-stack software engineer portfolio for hiring managers, technical leads, and product founders, in an architectural editorial specification style, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Three Dials
- **ENERGY: 2 (Balanced)**: Confident typographic hierarchy and exposed 1px architectural grid lines that establish authority without theatrical agency-portfolio gimmicks.
- **RHYTHM: 3 (Bold / Varied)**: Every section uses a distinct structural composition suited to its content rather than repeating a centered heading + card grid.
- **MOTION: 1 (Calm)**: Crisp hover, focus, and active states only; zero perpetual loops, floating elements, or stacked entrance animations. Respects `prefers-reduced-motion: reduce`.

## Identity & Motif
- **Identity Motif**: Numbered specification index headers (`01 / ABOUT`, `02 / EXPERIENCE`, `03 / PROJECTS`, `04 / CAPABILITIES`, `05 / CONTACT`) paired with exposed 1px structural rules (`#CEC8BC` in light mode, `#383632` in dark mode) inspired by engineering specification sheets and print monographs.
- **Focal Point per Screen**:
  - Hero: Left-aligned serif display name and role statement anchored against a technical metadata ledger.
  - About: Split narrative and academic ledger with a 4-cell typographic milestone strip.
  - Experience: Chronological specification table with left-hand period/location index and right-hand technical deliverables.
  - Projects: Two-tier hierarchy separating live production platforms (with real screenshots and live links) from internal enterprise systems (presented as an architectural index table without placeholder thumbnails).
  - Skills: Structured 6-domain capability matrix paired with a 3-pillar engineering practice bar.
  - Contact: Direct dispatch details alongside a fully labeled, validated message form.

## Color Palette (2 Core Neutrals + 1 Deliberate Accent)

### Light Mode (Warm Archival Paper & Ink)
- **Primary Surface (`--background`)**: `#F7F5F0` (Warm archival stone)
- **Elevated / Secondary Surface (`--card` / `--secondary`)**: `#EFECE6` / `#FFFFFF`
- **Primary Ink (`--foreground`)**: `#141413` (Contrast vs `#F7F5F0`: **16.8:1** PASS AAA)
- **Secondary Ink (`--muted-foreground`)**: `#4A4843` (Contrast vs `#F7F5F0`: **8.3:1** PASS AAA; vs `#EFECE6`: **7.7:1** PASS AAA)
- **Deliberate Accent (`--primary` / terracotta rust)**: `#9A3412` (Contrast vs `#F7F5F0`: **6.6:1** PASS AA; with `#FFFFFF` text: **6.9:1** PASS AA)
- **Structural Hairline & Control Boundary (`--border`)**: `#8C857B` for interactive boundaries (3.2:1 vs `#F7F5F0` PASS non-text contrast) and `#D6D1C7` for section hairlines.

### Dark Mode (Carbon Slate & Warm Bone)
- **Primary Surface (`--background`)**: `#111210` (Deep carbon slate)
- **Elevated / Secondary Surface (`--card` / `--secondary`)**: `#1A1B18`
- **Primary Ink (`--foreground`)**: `#F2EFE9` (Contrast vs `#111210`: **16.4:1** PASS AAA)
- **Secondary Ink (`--muted-foreground`)**: `#B5B0A6` (Contrast vs `#111210`: **8.7:1** PASS AAA; vs `#1A1B18`: **7.8:1** PASS AAA)
- **Deliberate Accent (`--primary` / amber copper)**: `#FB923C` (Contrast vs `#111210`: **8.2:1** PASS AAA; with `#111210` text: **8.2:1** PASS AAA)
- **Structural Hairline & Control Boundary (`--border`)**: `#6E6A63` for interactive boundaries (3.4:1 vs `#111210` PASS non-text contrast) and `#2A2B27` for section hairlines.

## Typography
- **Display & Section Headings**: `Newsreader` (serif) — lends editorial gravitas and distinguishes a senior engineer's portfolio from default SaaS templates.
- **Body & UI Controls**: `Plus Jakarta Sans` (sans-serif) — high x-height and open apertures for comfortable long-form reading across desktop and mobile viewports; also subtly nods to the engineer's Indonesian roots.
- **Technical Metadata & Tags**: `JetBrains Mono` (monospace) — strictly scoped to section index numbers (`01`..`05`), date ranges, technology tags, and contact coordinates; never used for large headings (R-06).

## One-Line Decision Ledger (R-31)
- **Why this color palette?** Warm archival paper (`#F7F5F0`), carbon ink (`#141413`), and a single terracotta-rust accent (`#9A3412` / `#FB923C`) replace the default blue-to-purple gradient with print-grade contrast (>6.6:1 AA across both themes).
- **Why this layout?** Each section's structure is dictated by its content shape (masthead hero, split bio/education ledger, chronological career table, two-tier flagship vs. internal project index, capability matrix, and direct dispatch form) to satisfy `RHYTHM 3`.
- **Why this typography?** Pairing `Newsreader` headings with `Plus Jakarta Sans` prose and `JetBrains Mono` metadata separates narrative voice from technical specifications without falling back to `Inter` everywhere.
- **Why this spacing?** A fluid scale (`py-12 md:py-20 lg:py-24` and `gap-6 md:gap-10`) gives mobile viewports tight, scannable density while allowing desktop viewports architectural breathing room.
- **Why use cards/tables selectively?** Only the three public products with real screenshots use visual media frames; the four internal enterprise systems use an honest specification ledger instead of `/placeholder.svg` boxes.
- **Why use minimal icons?** Decorative feature icons and emojis are stripped so only functional affordances (external link arrows, theme toggle, mobile menu, and form status indicators) carry visual weight.
