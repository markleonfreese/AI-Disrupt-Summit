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
