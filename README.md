# WayPoint
**Go anywhere. Feel prepared. Feel included.**

An inclusive, offline-first prototype for discovering places, planning trips and navigating events.

## Run locally on a Mac
Requires Python 3 to serve the site and Node.js 20+ for tests. No npm dependencies, API keys, accounts or build step are required.
```sh
git clone https://github.com/RockyTheDawg/Project-WayPoint.git
cd Project-WayPoint
npm run dev
```
Open http://localhost:8000. Run `npm test` and `npm run check` to validate the source. Ctrl+C stops the server. All source files can be edited in any code editor, including on a flight without Wi-Fi.

## Prototype features
- Search and filter the fictional Willow District directory; interactive schematic map with location markers, zoom and accessible list.
- Local facility preferences, saved places, sample convention schedule and venue guide.
- Trip planner with reservations, meetups, packing checklist, reminders as notes, USD expense estimates and JSON export.
- Local location suggestions, optional photo uploads, reviews and corrections. No submission leaves the browser.
- Light/dark/system themes, larger text, contrast, reduced motion, native keyboard controls and screen reader labels.
- PWA manifest and service worker cache. Visit once over HTTPS or localhost, wait for service worker installation, then use the Offline access status and reload offline.
- Local storage and JSON data export. All essential features are free.

## Data & limitations
All initial places, distances, facilities, schedules and announcements are **fictional examples**. The map is schematic, not a basemap or navigation tool. Community and organizer source labels are examples, not actual validation or ADA compliance certification. Local submissions do not appear on the schematic map because no geocoding is performed. There is no backend, sign-in, real-time data, shared accounts, push notification, payment or cross-device collaboration. Local storage is browser-specific and can be cleared by the browser or user; exports are plain JSON, not encrypted. Cache availability is browser-dependent. Accessibility is a design goal, not a certified audit.

## Architecture
Static ES modules, HTML and CSS (no dependencies) keep this first milestone small and fully editable offline. `data.js` holds the example directory and event. `model.js` holds testable filtering and state functions. `app.js` implements views/interactions; `sw.js` handles the offline app shell. A future React/TypeScript migration can retain this data model, move larger data to IndexedDB and integrate licensed offline maps and an authenticated moderated backend.

To deploy, enable GitHub Pages from the repository's main branch root in Settings → Pages. All asset URLs are relative for project subpath hosting. Update the service worker cache version whenever changing cached assets.

## Next steps
- Test with attendees and accessibility users; perform keyboard, screen reader and WCAG 2.2 AA audits.
- Introduce a verified facility directory, real maps, timestamps, moderation and reporting workflow.
- Add IndexedDB, import/export, explicit consent and storage controls.
- Add organizer accounts, event publishing and collaboration; consider premium organizer services while keeping accessibility information free.

Pull requests welcome. Keep changes small and include tests.
