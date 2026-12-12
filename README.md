# AI Disrupt Summit Companion
Unofficial local-first attendee PWA, based on [WAMCon Companion](https://github.com/markleonfreese/WAMCon-Companion). Programme from the supplied 12 December 2026 agenda PDF. Official agenda: https://perthai.org/summit-2026/agenda/.

Personal recommendations, notes and plans must remain on-device; do not commit personal exports. Scores are personal relevance, not organiser ratings. Static assets only, no backend or tracking.

Run locally: `python3 -m http.server 8080 --directory public`. Deploy to Cloudflare Workers Static Assets with `npx wrangler deploy` only when approved.

## Bring your own AI
Copy the agenda prompt, paste into an AI assistant of your choice, answer clarifying questions if needed, then paste or import raw JSON or a Markdown fenced JSON block. Preview and apply with add/replace plan. No notes, check-ins or private preferences are sent in the prompt. Keywords are editorial summaries, separate from event facts. Run logic tests with `node --test tests/*.test.mjs`.

## Optional clash detection
Identify clashes is on by default and remembered on this device. It checks advertised AWST intervals, warns before adding overlaps, labels confirmed and possible overlaps (unknown end) on session cards, and summarises plan clashes. Back-to-back sessions are not overlaps. Users can keep alternatives or turn detection off. Import previews follow the same setting.

## Personal relevance and top picks
Every imported score is shown out of five; 5/5 is Must see. Top picks show up to three highest-scored remaining sessions (4/5 or above), with an archive view after the event and a link to all scored sessions. See [framework extraction brief](docs/FRAMEWORK.md) for the proposed event-neutral reusable template and portable HTML build.
