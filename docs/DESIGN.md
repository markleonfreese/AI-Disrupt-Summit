# AI Disrupt Summit 2026 — source design

Source: https://perthai.org/summit-2026/agenda/
Capture: 12 December 2026, Firecrawl live mobile scrape HTTP 200, ID 01a26945-b86e-7718-bdbd-6c35d252eef3. HTML, Markdown, branding, links returned. Full-page screenshot URL returned but its pixels were not independently inspected; layout observations below are based on the three mobile screenshots supplied by the owner and corroborating HTML structure.

## Extracted tokens

| Role | Value |
| --- | --- |
| Primary | #FF9E2C |
| Secondary/dark | #050A17 |
| Accent | #571BC1 |
| Background | #F9FAFB |
| Primary text/link | #3E4B6F |
| Primary button | orange background, dark text, 12px radius |
| Secondary button | dark background, #FEFEFF text, pill |
| Heading | Space Grotesk, Inter, system fallback; h1 28px, h2 12px in extracted sample |
| Body | Inter, system fallback; 16px |
| Spacing base | 12px |
| Radius | 12px |

These are Firecrawl branding estimates/extractions, not a complete CSS audit. Track colours, gradient stops, break card layout and responsive dimensions remain screenshot-based approximations.

## Structure and components
Hero with back link, round Perth AI mark, organiser eyebrow, title, subtitle, stacked metadata pills and PDF action. Event information card with orange ticket action and wrapped navigation pills, purple active state. Track legend; morning section; shared activity cards; breakout group themes/chairs; time rows; speaker-first cards with coloured top borders, type/duration/changeover labels, names and photos, talk title and description; continuation indicators; lunch and afternoon tea; lightning talks and close. In desktop layout, parallel tracks are columns; the provided screenshots establish mobile stacking, not exact desktop breakpoints.

## Assets and links
Official logo reference: https://perthai.org/perth-ai-badge.webp . Speaker image URLs and official anchors are published in agenda HTML, e.g. https://perthai.org/summit-2026/speakers/#andy-spamer and https://perthai.org/images/2026/1212-disrupt-summit/speakers/andy-spamer.webp . No image copied, hotlinked or assumed licensed. Use authorised local asset copies only. Font family names used with system fallback; no font binaries or new network dependencies added. Official navigation and speaker links restored; no claim of organiser affiliation.

## Extensions and validation
Keep planner, personal relevance, clash indicators, import, notes and check-ins as local interactive extensions. Workshop room confirmed as Room 418, Library, Level 4; start/end and all 40 stable IDs unchanged. Earlier PDF is still the source for the remaining programme records. Continuation markers and chair/theme metadata remain future visual refinements; avoid introducing duplicate attendable sessions. Original screenshots are the acceptance reference; verify 320/390px layout, screen reader semantics, import and state preservation before release. No live browser acceptance or deployment yet.


## Fidelity correction after v6
Owner rejected v6 as unlike the official site. Default to full source-order programme, place all extra controls in one collapsed companion drawer, preserve shared breaks and keynote cards, group workshop by source display slot while preserving actual start, match source track order, add theme/chair blocks and non-attendable continuation markers. Restore ticket link. Use source geometry from Firecrawl raw HTML capture 01a269bb-de28-773d-8e7e-16868cdb597e and owner mobile screenshots; source CSS base has older colours, so visible screenshot/branding tokens take precedence. Text-only organiser mark is a deliberate substitute pending image permission; no claim of exact asset fidelity. Candidate requires visual acceptance before release.
