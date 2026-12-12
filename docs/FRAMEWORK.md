# Event Companion Framework: extraction brief

Status: proposed framework, proven feature set in Summit and WAMCon; not yet a general-purpose implementation.

## Problem
Attendees and event organisers should not have to maintain separate app code for every conference. Reuse a tested event-neutral application, not a regenerated app for each agenda. A chatbot helps interpret event materials and collect missing inputs; deterministic code validates, builds, ranks and detects clashes.

## Delivery modes
1. Hosted: fork or use a GitHub template; configure event data and brand; run tests; deploy public static assets to the owner's own Cloudflare Workers account (or any HTTPS static host). No shared credentials; choose worker name and account explicitly. Document Git integration and manual Wrangler deploy; no required backend.
2. Standalone: generate a single self-contained HTML file containing the same app logic, CSS, event data and optional personal recommendations. No external dependencies, no fetch for local data. Phone browser support for file:// storage and opening downloaded HTML varies. Treat this as portable offline HTML, not a guaranteed installable PWA. Offer export/import if storage fails. For a genuine installable offline PWA, generate an HTTPS-hostable ZIP with manifest, icons and service worker. Do not require local server expertise from attendee.

## One configuration contract (proposed v1)
- event.json: schemaVersion, eventId, title, startDate, endDate, IANA timezone, venue, source URLs, agenda source/version, theme tokens, tracks and colours, public links, optional feature flags.
- schedule.json: immutable session ID, local date/start/end (nullable unknown end), track ID, title, speakers, location, description, editorial keywords, source locator, optional flag. Explicit handling of multi-day and overnight times; no guessed times.
- recommendations.json: event ID, schema version, session-ID keyed integer 1–5 scores and concise reasons, suggested plan IDs, non-sensitive provenance. Optional separate private backup contains notes, attendance and settings. Reject invalid or cross-event IDs before applying. Never bundle a person's recommendations into a public deployment.
- branding: local assets with permission, accessible colours, neutral fallback; avoid implied affiliation.

## Required feature parity
Live now/next and archive; personal fit score /5 and rationale; top remaining 5/5 and 4/5 picks, all scored sessions; local plan, notes, check-ins, optional clash detection (unknown end = possible), tracks, search, personal LLM prompt containing public agenda and keywords, clarifying questions when context missing, versioned JSON/Markdown response import with preview and merge/replace, offline cache, install when supported, export/restore, private local state, no analytics or API dependency.

## Chatbot workflow
Read repository README, AGENTS.md, configuration schema and build commands first. Request event name, dates/timezone, source agenda (URL/PDF/text), venue, branding, desired hosted vs portable deliverable, and optional private attendee recommendations. Ask only for missing material inputs. Extract and cite facts; distinguish editorial keywords. Present ambiguities (especially timing) for confirmation. Generate validated config and agenda rather than rewriting core logic. Execute deterministic builder and tests, show evidence and deliver ZIP/HTML or GitHub fork deployment instructions. Never embed credentials, private profile, or personal exports in public files. If execution unavailable, output validated candidate data and exact commands, not a claim of successful build.

## Proposed repo layout
AGENTS.md; README.md; schemas/; src/; events/example/; scripts/validate.mjs; scripts/build.mjs; tests/; dist/ (generated); docs/hosting.md; docs/chatbot.md. Example event synthetic, not summit-specific. Build outputs: dist/pwa/ and dist/companion.html; generated cache name and storage namespace scoped by event and release; static security headers. Keep event source snapshots separate from code. Template has no fixed cloud account, domain, date or timezone.

## Extraction stages
1. Inventory WAMCon/Summit core vs event data; select Summit implementation as starting point, preserve both deployed instances.
2. Extract config and schema, remove hard-coded event constants, create synthetic multi-day event. Test event isolation, timezone/DST, malformed data, overnight intervals, unknown end, import compatibility.
3. Produce reproducible static PWA and standalone HTML from same core; ensure standalone export works without network; test mobile, installation and offline after first load. Test storage fallback.
4. Document owner fork/template setup, explicit Cloudflare account selection and chatbot instructions. Test a second independent event from raw agenda without changes to core code. Publish framework separately only after owner approval and acceptance.


## WAMCon parity audit (12 December 2026)
Sources: [WAMCon main at 4d78675](https://github.com/markleonfreese/WAMCon-Companion/tree/4d786755e7408f0011a545f1e5f8b9fd7afc21c3), [draft PR #1](https://github.com/markleonfreese/WAMCon-Companion/pull/1), REUSE-AND-DEPLOYMENT.md, .github/skills/idea-to-live-app/SKILL.md. Source review only, no change to WAMCon. Its main has 30 conference records (one untimed showcase overview), 25 timed showcase records, 25 profiles and no checked-in automated test suite. PR candidate changes attribution, semantics, contrast and cache version; not production evidence.

### Additional proposed core requirements
- Date navigation generated from event dates (Today, individual days, all days), explicit before/during/after and end-of-day states, countdown until next known start, live end time, jump to now or browse programme. Preserve open details, focus, draft notes and scroll on clock updates.
- Optional start and end; display time not listed for untimed records; distinguish uncertain times from known overlaps. Non-attendable programme group/overview records must not create duplicate timetable clashes with their member sessions. Handle actual overnight dates and timezone/DST.
- Event group/track/session type as separate fields; configurable labels, group overview, independent programme views, venue filters. Practical/eligibility details, role line, source URLs/locators, collapsible descriptions and visible topic/genre tags. Keep source fact vs editorial tag vs personal reason distinct.
- Separate reusable people/performer profile entities (IDs, roles, biographies, genres/topics, source and links); many-to-many session associations. Do not use personal fit to replace factual descriptions or practical guidance.
- Attendance history with ISO check-in timestamps, confirmed undo preserving notes, accurate save feedback. Keep JSON as versioned restore format and add readable Markdown/plain-text notes export with title/date/time/venue/people/attendance and notes; export user-selected records. Legacy WAMCon plain-text and Summit JSON migration adapters, deterministic stable IDs, preview unmatched/ambiguous records; never silently match only venue/time or discard differing notes.
- WAMCon fit values are decimal /5; Summit uses integer /5. Preserve historical decimals in a separate migration policy (no silent rounding); keep new LLM schema integer until a deliberate versioned decision. Separate editor-curated programme priority from personal relevance. No seeded private scores in public builds.
- Generated PNG 192/512 icons plus Apple touch icon, manifest and mobile safe-area support, accessible group controls/pressed states, high contrast past cards without reducing text opacity. Visible author, attribution, feedback/issue link, official/unofficial and maturity labels configurable. Test narrow mobile widths (320/390), desktop, keyboard and offline.
- Source versions, freshness and update banner; scoped cache cleanup only; exclude repo/docs/secrets/private exports by build allowlist rather than relying on root assetsignore; secure headers, safe text rendering and local-only storage failure handling. No broad cache deletion copied from WAMCon.
- Reuse WAMCon MIT licence for original code/docs only, preserve notices. Third-party event branding/data/media require separate rights review; public availability is not blanket redistribution permission.

### Optional event-specific modules
- Showcase/performance lineup independent of timetable, multivenue overview/set times, artist directory; group summaries and external links; ticket price/status/waitlist and eligibility with source and checked/as-of date. No checkout or live availability claim. WAMCon implements these as bespoke sections, not general modules.
- Venue maps, speaker pages, resource index and live change/status banner are ideas in WAMCon reuse guide, not implemented in WAMCon. Make config-driven optional capabilities, not mandatory first release. A shared multi-event hosted shell is later scale option, not needed for personal forks.

### Guided build and publication
Adapt the WAMCon idea-to-live-app skill into a chatbot-facing EVENT-COMPANION guide: user problem and event shape -> source-backed extraction -> validation/ambiguity report -> propose modules and labels -> user adjusts/approves -> generated preview -> acceptance checks -> explicitly approved publish or portable file -> iteration. Ask only material missing questions, prefer deterministic builder, no account/secret handling in chat. Include non-terminal GitHub template and Cloudflare Workers Builds setup with actual account/repo selection and preview branches, optional CLI/other static hosting, free-tier caveats, verified preview/live URLs, branch approval and rollback guidance. Never claim a deployed or installable output before verifying. Record version, evidence and feedback. Preview-first when others rely on live URL; no automatic production changes without authority.

Acceptance extension: build an unrelated multi-day conference and a multi-venue music showcase from config alone, including untimed parent overview, attendee-safe private overlay, decimal legacy import, notes export/restore, timezone/date boundaries, accessibility and mobile offline/installation. Preserve both existing event deployments. These are proposed requirements, not implemented framework features.
