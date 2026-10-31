# GhostPair validation

## 0.7.1 release checks: October 31, 2026

All workspace type checks, **287 Vitest tests in 21 files**, **9 Node CI/release tests**, **158 UI assertions**, store packaging and a final store extension rebuild passed. Both ZIPs use version 0.7.1 and the official Heroku defaults; their manifests omit the debugger permission, extension key and update URL. The compatibility option is absent. Native PostgreSQL integration passed the shared storage contract, persistence across restart, migration, dry-run and conflict rollback. The isolated Heroku runtime test passed fresh installation, development-dependency pruning, missing-database rejection, assigned `PORT`, privacy, persisted credentials across restart and shutdown using Node 24.15.0.

Frame checks passed in Chrome 156.0.8078.76 and Edge 156.0.4314.58, including cross-origin and nested frames, SPA navigation and real video. The local compatibility matrix passed eight Chrome/Edge scenarios covering same-family video, clicks, Unicode input and cleanup, plus cross-protocol rejection and its error message. Website language checks passed on three pages at 1440, 390 and 320 pixels, including the compact control, keyboard focus, persistence, cross-tab synchronization, storage failure and preserved demo state. Full website checks passed at five viewport widths, covering navigation, focus, previews, the local guide, reduced motion, video fallbacks, assets and fonts. The desktop and touch-width language controls and native menu were visually reviewed.

The official Heroku service returned healthy `/health` and `/ready` responses. Chrome 156.0.8078.76 verified four successful pairings through the official service and default STUN: published 0.6.6 with 0.6.6, published 0.7.0 with 0.7.0, published 0.6.6 host with 0.7.0 guest, and 0.7.1 with 0.7.1. Each included decoded tab video, a remote click, Unicode input and cleanup. Both directions between 0.6.6 and 0.7.1 were rejected while the host remained available, followed by cleanup. The published ZIP digests matched the values recorded below. A separate direct WebSocket probe verified simultaneous protocol-4 and protocol-6 rooms, same-family pairings and cross-protocol rejection.

These browser checks used disposable profiles on one Windows computer with site permissions pregranted and clipboard sharing off. They do not establish separate-computer or cross-network connectivity, native permission prompts, clipboard behavior, or Edge connectivity through production. No server deployment was performed.

## Official server compatibility: October 31, 2026

The published Chrome ZIPs for [0.6.6](https://github.com/ThomasSerna/GhostPair/releases/download/v0.6.6/ghostpair-chrome-0.6.6.zip) and [0.7.0](https://github.com/ThomasSerna/GhostPair/releases/download/v0.7.0/ghostpair-chrome-0.7.0.zip) passed four live pairings through `https://ghostpair-3c9f3903aad3.herokuapp.com`: 0.6.6 → 0.6.6, 0.7.0 → 0.7.0, and both host/guest directions of 0.6.6 → 0.7.0. The ZIP SHA-256 values matched the GitHub release asset digests: `76c7d4d5a599e770fefb9f98dc952d0bdb2fe58a3a615c99bf6ca19b8f95954e` for 0.6.6 and `58068bab11580e1f625bafd36869d0db28ad7fb3d5a7dd1329f1feff7bb62bc3` for 0.7.0. The published packages connected using their default settings. The server's `/health` and `/ready` endpoints both returned HTTP 200.

Each pairing connected both participants, decoded shared tab video, applied a remote click and Unicode text, and returned the guest to idle after the host stopped. Tests used Chrome **156.0.8078.76**, two disposable profiles on one Windows computer, a synthetic local page and test copies with site permissions pre-granted. Clipboard sharing was disabled; Edge, native permission prompts, and connections between separate computers or networks were not tested.

A separate build from commit `9f939c2` also passed 0.7.0 → 0.7.0 with default settings and both mixed directions against 0.6.6 with **Connect with GhostPair 0.6.6** enabled on the current build. The cached 0.6.6 ZIP used in these mixed checks had byte-identical extracted contents to the published ZIP, although its archive digest differed. No production deployment was performed.

## Repository audit fixes: October 28, 2026

Workspace type checks, the production build, **282 Vitest tests across 21 files** and **9 Node CI/release tests** passed. These include fragmented transfer expiry, escaped 256 KiB clipboard text, legacy capability negotiation, signaling-origin validation, saved identities, snapshot publication and the generated-site CI check. `tests/browser/environment-check.mjs` passed build-default precedence, private-value exclusion and disposable package checks.

The DOM-control probe passed in Chrome **156.0.8078.49** and Edge **156.0.4314.50**, including numeric and email editing, `maxlength`, Unicode selection, cancellation and React-controlled input. The questionnaire probe passed **40 comparisons** across both browsers. The visual probe passed in both browsers, including local clipboard events, IME and drag concurrency, non-mutation and adaptive styles. These probes use synthetic pages and a stubbed extension runtime; they do not validate video capture, actual extension permission prompts or the system clipboard.

The extension frame probe passed in Chrome **156.0.8078.49** and Edge **156.0.4314.50** with local signaling, synthetic pages and disposable browser profiles, including cross-origin and nested frames and native video. The landing language check passed at desktop and mobile widths, including the Explore demo's initial message, action feedback and error in English and Spanish.

The local Chrome compatibility test passed all four pairings of the actual 0.6.6 build and the updated 0.7 build, including video, clicks, Unicode input and cleanup; clipboard sharing was disabled in this test. A second landing build matched the committed generated files, and the CI generated-site guard passed.

The full landing inspection passed at five viewport widths, checking navigation, focus, preview assets, video and reduced motion.

Separate native-session smoke runs passed with **Chrome→Chrome**, **Edge→Edge** and **Chrome→Edge**, each rendering 30 video frames in a three-second sample. They covered independent extension IDs, long metadata on unshared tabs, page addresses with ports, root and embedded questionnaires, cancellation, toolbar state and session cleanup. An initial combined run reported the first two pairs passing but exited with no diagnostic and no result for the third; all three were then rerun individually with exit code 0. These checks use synthetic pages, local signaling and STUN, disposable browser profiles and test-only site permissions; they do not validate production services, actual permission prompts or the system clipboard.

## Mixed 0.6.6 and 0.7 sessions: October 28, 2026

Workspace type checks, **243 Vitest tests**, **8 Node release tests**, and all production builds passed. Server tests cover strict legacy message validation, wrong credentials, concurrent legacy/current rooms, cross-mode rejection, shared authentication limits and competing guest checks. Legacy password hashing retains the original `scrypt` work factor (`N=131072`, `r=8`, `p=1`) and runs one hash at a time per server to bound memory; the 33 server tests also passed after this resource limit was applied.

`node tests/browser/compatibility.mjs chrome` builds the actual 0.6.6 source at commit `87c845ca88118d127b431cb12930122e2c92cdeb`, including its protocol-4 package, in a disposable directory. Chrome checks passed for 0.6.6 host → 0.7 guest, 0.7 host → 0.6.6 guest, default 0.7 → 0.7, and 0.6.6 → 0.6.6. Each checked decoded tab video, remote clicks, Unicode input and session cleanup. These use synthetic pages, local signaling/STUN, and disposable profiles with test-only site permissions. The 0.7 compatibility option was verified off by default, saved and restored through the settings UI, and visually checked in English and Spanish at the shipped 398px popup width. Privacy text rendered without overflow at 360px and 1280px.

No Edge, separate-computer/network, production deployment or Chrome Web Store update is claimed. The current 0.7 build must be reloaded and the updated server deployed before these changes affect users; 0.6.6 installations need no update.

## Extension audit, SPA navigation and 0.6.6 packages: October 25, 2026

Release **0.6.6** includes the SPA navigation fix (`history.pushState` / `history.replaceState` keeping the shared view and remote control active without resetting document capture), resolves clipboard and viewer race conditions (publishing pre-connection remote clipboard state before starting the initial clipboard poll, propagating automatic clipboard error disablement across host snapshots and the guest offscreen adapter, recreating an idle offscreen document on demand for guest clipboard reads/writes, cleaning up pending viewer requests when the connection page reconnects on the same tab, and preserving the active `<video>` stream when toggling remote control or receiving presentation metadata after the first decoded frame), and removes dead markup, redundant state checks, duplicate/unused CSS selectors and leftover untranslated clipboard messages. Root/workspace/lockfile/manifest versions match **0.6.6**; permissions, Heroku signaling defaults and peer protocol **4** are unchanged.

Workspace type checks, **181 Vitest tests in 17 files**, **8 Node release tests**, **140 UI assertions**, preview/store export (`export-previews.mjs --store`) and `npm run package:store` passed, producing `ghostpair-chrome-0.6.6.zip` and `ghostpair-edge-0.6.6.zip`.

## Heroku endpoint and 0.6.5 store packages: October 24, 2026

Release **0.6.5** switches the public production defaults, official server preset, installation guide and release instructions to `https://ghostpair-3c9f3903aad3.herokuapp.com`. The origin has no `/ready` suffix. Root/workspace/lockfile/manifest versions match; permissions and peer protocol **4** are unchanged. A regression confirms saved Render settings and credentials remain intact and switching to Heroku registers an independent identity.

`npm ci`, workspace type checks, **175 Vitest tests in 17 files**, **8 Node release tests**, **140 UI assertions**, environment/build-precedence checks and `npm run package:store` passed. Both ZIPs contain **18 files**, Manifest V3, the existing permissions and Heroku defaults, without environment files, source maps, tests, required test host grants or the old Render origin in runtime JavaScript.

`npm run test:heroku` passed on Node **24.15.0** using isolated Docker PostgreSQL: fresh signaling-only build, development dependency pruning, missing-database rejection, injected port, health/readiness/privacy, authenticated registration, persistence through database/server restart and the Windows shutdown-handler bridge. The Chrome-to-Chrome smoke passed on **Chrome 155.0.8059.86** with separate extension IDs, real tab video, root/embedded questionnaires, cancellation, tab authorization, control withdrawal and session termination. Temporary test copies pregrant site access; the shipped manifest does not.

The real-session preview exporter regenerated and verified the website examples and all three visually reviewed **1280×800** store PNGs for 0.6.5. Metadata records the Heroku build defaults and local signaling/STUN test session. Production landing checks covered five viewports; installation/explore checks passed after updating their expected production URL. The updated privacy source rendered without overflow or page errors at 360 and 1280 pixels.

Read-only production checks returned **200** from Heroku `/health` and `/ready`, **204** with the expected Chrome origin from registration preflight, and a successful WSS upgrade to `/v1/connect` with normal TLS certificate verification. No production registration or session was created. These checks do not establish long-term uptime, database backup restoration or cross-network WebRTC behavior.

Read-only Heroku CLI checks confirmed Cedar, stack **heroku-26**, US region, maintenance off and no external log drains. PGBackups listed no schedules, backups, restores or copies. The privacy source records the verified Logplex configuration and the absence of configured PGBackups; scheduling and testing recovery remain outstanding. The live Heroku and GitHub Pages privacy copies still described Render at inspection time and require deployment before store review. Publisher declarations, native clean-install permission/clipboard checks and separate-computer/network sessions remain unverified. No store submission, production database operation or deployment-setting change was performed.

## Heroku and Chrome Web Store preparation: October 24, 2026

Prepared the official Node buildpack entrypoint, Node 24 bounds, PostgreSQL-only Heroku startup guard, safe runtime environment example, and migration/rollback runbook. Render remains the official endpoint; the extension version stays **0.6.4** until the actual endpoint change. CI now includes the isolated Heroku build/runtime smoke before the existing production build.

Workspace type checks, **174 Vitest tests in 17 files**, **8 Node release tests**, the full production build, and Chrome/Edge store packaging passed. The built public defaults remain `https://ghostpair.onrender.com` and the existing external STUN service. No extension permissions, peer protocol or deployment settings changed.

`npm run test:heroku` passed on Node **24.15.0** with an existing native PostgreSQL installation: fresh source compilation through `heroku-postbuild` generated only signaling, development dependencies were pruned, a missing Heroku database rejected startup without creating SQLite, and the production entrypoint passed injected-port, health/readiness, privacy, registration and authentication checks. The same credentials authenticated after restarting both the server and PostgreSQL. Windows exercised the shutdown handler using a test-only IPC signal bridge; real POSIX `SIGTERM` and the Docker path remain for Linux CI. The full `test:postgres` contract, restart persistence, SQLite import, dry run and conflict rollback suite also passed with isolated native PostgreSQL. Docker was unavailable locally; no container result is claimed.

The Chrome-to-Chrome browser smoke passed on **Chrome 155.0.8059.86** with independent extension IDs, real tab video, root/embedded questionnaires, cancellation, tab authorization, pause/control withdrawal and termination. The native product-preview exporter passed exact geometry/styles, inert export safety and responsive scaling checks. Its `--store` mode produced three visually reviewed **1280×800** PNGs in `docs/store/`, using a real local WebRTC session and synthetic content. Consent and controls use unmodified native-scale UI captures beside captions; collaboration captures the live viewer. Metadata records the production build defaults and the isolated runtime setup; site access was pregranted only in disposable test copies.

Production landing QA passed five viewports, navigation/focus, installation guide, guided demo, embedded previews, video lifecycle/fallbacks, reduced motion and project-relative assets. Privacy rendered without overflow or page errors at 360 and 1280 pixels. Publisher data and verified-deletion instructions are filled in; current Render provider retention remains explicitly unverified and is a store-submission gate.

No Heroku resources, account verification, credit activation, production migration or store submission were performed. Native clean-install permission prompts/revocation, Windows clipboard content, two-computer/two-network sessions, live Heroku TLS and production backup restoration still require the pre-publication checks. These local captures and tests do not establish those results.

## First-use sharing and 0.6.4: October 19, 2026

Release **0.6.4** moves the initial host permission request and its continuation into the background worker. Approval preserves the original tab, password and clipboard choice even when the toolbar popup closes. Denial, API failure and cancellation before or during the permission request do not start capture or transport. Passwords remain outside stored application state.

Workspace type checks, **172 Vitest tests in 17 files**, **8 Node release tests**, production builds, **140 UI assertions** and store package validation passed. Both browser ZIPs use **0.6.4**, the official signaling endpoint and the existing permission set; peer protocol **4** is unchanged.

Native toolbar checks passed on Chrome **155.0.8059.84** and Edge **155.0.4283.62**. The regression calls the real permission API from the original toolbar gesture, delays its result, destroys the actual popup, then verifies a real waiting sharing session with the original authorized tab and password. Existing popup size and focus checks also pass. The test copy has site access already granted, so approval timing is simulated; clicking the native permission dialog on a clean installation remains a manual check. No push or deployment was performed.

## Repository simplification and 0.6.3: October 3, 2026

Release **0.6.3** implements the repository audit: shared browser helpers and connection validation, derived landing-demo state, simpler media bookkeeping, standard-library password hashing and test waits, and removal of unused telemetry, polling, metadata, styles and protocol build output. Saved connection codes, settings, preview durations, permissions and peer protocol **4** remain compatible. The direct-route checks and extension keepalive are retained.

Final workspace type checks, **153 Vitest tests in 16 files**, **8 Node release tests**, production builds and `npm run package:store` passed. Root/workspace/lockfile/manifest versions match **0.6.3**. Both ZIPs contain **18 files**, the official signaling endpoint, Manifest V3 and the existing permission set, without environment files, tests or source maps.

UI inspection passed **138 assertions** and produced **21 screenshots** without page errors. New regressions cover delayed initial status responses in the popup and viewer, stale replies from replaced viewer ports, and current-port snapshot fallback. Subscribed state remains authoritative after periodic status polling is removed.

The complete native **Chrome→Chrome**, **Edge→Edge** and **Chrome→Edge** session suites passed on Chrome **154.0.8037.93** and Edge **154.0.4258.53**, including independent extension IDs, native video, root/embedded questionnaires, cancellation, pause, tab authorization, reconnect and continued sessions after signaling loss. Capture authorization, DOM control, environment/package isolation, embedded-frame routing, visual simulation and all **40 questionnaire comparisons** passed. Native toolbar popup checks passed **seven states per browser**, at **398px** wide and **432–600px** tall without overflow; the sharing setup remains **398×565px**. Native sharing and viewer screenshots were inspected.

Production landing QA passed **five viewports**, navigation/focus, embedded previews, interaction modes, video lifecycle/fallbacks, reduced motion and local assets. JavaScript is **113.8 KiB gzip**. The native example exporter verified matching geometry/styles, inert behavior and responsive scaling. The synthetic Chrome loopback benchmark passed for both the historical MVP and current native-video build; it is a fixture comparison, not a measurement of this cleanup's performance gain.

PostgreSQL integration passed storage contracts, restart persistence, migration, dry run and conflict rollback. The signaling Docker image built and passed health/readiness, configured-port, privacy, origin and restart-identity checks. Its runtime resolves protocol source, runs as the nonroot user and excludes React, React DOM, Scheduler, signaling source and protocol tests. No push or production deployment was performed.

## Connection-code placement correction: October 3, 2026

The small **Your connection code** line now appears inside the **Share your tab** setup panel, between its introduction and password form. The initial Share/Join screen has no code. Version metadata remains **0.6.2**. Extension build and type checks, **126 UI assertions**, and the native popup checks in Chrome and Edge passed; sharing setup remains **398×565px** with no overflow. Updated screenshots and the exported sharing example confirm placement and readable text. Earlier release validation below records the original placement.

## Connection code and 0.6.2 preview durations: October 3, 2026

Release metadata has matching version **0.6.2** in the root package, all four workspace packages, their lockfile records and the extension source manifest. The versioned release notes, current publishing package names and current behavior documentation cover the connection code beneath **Share my tab**, default 0.5-second temporary previews, the 0.1–10-second range and persistent button previews. Earlier validation records below describe their original releases.

Workspace type checks, **149 Vitest tests in 16 files**, **8 Node release tests**, production builds and `npm run package:store` passed. Both ZIPs contain **18 files**, version **0.6.2**, the official signaling URL and the new connection-code text. Regression coverage includes saved-duration migration without losing persistent choices, rejecting new durations above 10 seconds, cancelling temporary expiry when switching to persistent, and restoring the configured 10-second expiry across authorized frames.

`node scripts/inspect-ui.mjs` passed **125 assertions**, produced **21 screenshots** and reported no page errors. Actual toolbar popup checks passed **seven states in each browser** on Chrome **154.0.8037.93** and Edge **154.0.4258.53** at **398px** wide and **456–600px** tall. The real home screen explains code generation on first installation and displays the actual saved code after sharing ends and returning home. Screenshots confirmed the small code text fits beneath the sharing action. The visual probe passed in Chrome and Edge, including button previews remaining after 600ms under **Until cleared** and clearing only their category while preserving text. The exporter refreshed the native UI examples and checked matching geometry/styles, inert behavior and landing scaling. Render's current **After CI Checks Pass** setting on `main` was verified without modifying it.

Production landing QA passed **five viewports**, including navigation/focus, embedded previews, interaction modes, video playback/fallbacks, reduced motion and local assets. Landing JavaScript remains **113.9 KiB gzip**.

## Native popup sizing and 0.6.1 previews: October 3, 2026

A real browser-toolbar report exposed a sizing regression that the 0.6.0 UI checks, with a fixed viewport, did not exercise. The popup's `max-width:100vw` depended on the viewport Chromium was trying to calculate. The native action target reproduced at **74px** in Chrome and Edge. Version **0.6.1** gives the popup document an explicit 398px width and removes that circular constraint.

`npm run test:popup` passed **seven native states in each browser** on Chrome **154.0.8037.93** and Edge **154.0.4258.53**. It opens the actual toolbar action in new visible profiles and attaches to its `other` target without resizing or emulating a viewport. Home, sharing, custom settings, visible Save, a waiting sharing session, expanded feedback and its lower controls all remain **398px** wide and **432–600px** tall, without horizontal or outer-document overflow. Session actions occupy a separate area; Save, Clear previews and End session remain visible and focusable. Before/after screenshots were inspected. Evidence is in `tests/browser/.artifacts/popup-native-*`.

All three GitHub Pages examples were exported again from the current production extension. The exporter now visits the site's lazy-loaded preview choices and checks the current frame selectors. Original/exported element geometry and styles match; examples remain inert, exclude real session credentials, and preserve viewer scaling at 375, 768 and 1440px plus high-density rendering. The embedded examples and mode labels were inspected on desktop and mobile. Source and generated website files are committed together.

Workspace type checks, **147 Vitest tests**, **8 Node release tests**, all production builds, **110 UI assertions**, and the production landing checks at **five widths** passed. Both store ZIPs contain 18 files, version **0.6.1**, the official server preset and the popup sizing fix. Production permissions, capture, control, transport and protocol 4 are unchanged. The native regression grants host access only in its disposable test copy; real permission prompts and the other publication checks below remain separate. Render configuration was not modified.

## Sharing interface and 0.6.0 packages: October 3, 2026

Workspace TypeScript checks, all **147 Vitest tests in 16 files**, the **8 Node release tests**, and extension production compilation passed. New checks cover official/custom preset inference, existing connection validation, settings persistence and identity restoration per server, and rejection of connection-setting changes during a session. Peer protocol 4 is unchanged.

`node scripts/inspect-ui.mjs` passed **110 assertions** and produced **21 screenshots** with no browser page errors. Coverage includes Share/Join navigation, full sharing consent, password cleanup, denied and delayed permission requests, cancellation, official settings without technical fields, custom validation and persistence, a session starting while settings are open, clipboard initially off, waiting/connected/paused sessions, zero/one/five shared tabs, unavailable capture, automatic interaction preferences, and keyboard focus above the reserved session actions. The 398px popup and wide/narrow viewer captures were visually inspected; permission and state scenarios in this script use mocked extension APIs.

The visual/page-panel probe passed in Chrome and Edge, including preview behavior, trusted local controls, hidden-panel restoration, narrow layout, and cleanup. The final production extension passed real local **Chrome→Chrome** and **Chrome→Edge** session suites on Chrome **154.0.8037.93** and Edge **154.0.4258.53**. These exercise native video, preview/full-control interactions, root and embedded questionnaires, pause, control withdrawal, tab authorization, cancellation, reconnect, and continued sessions after connection-server loss. Real viewer screenshots were inspected. Reports and captures are under the ignored `tests/browser/.artifacts` directory.

`node scripts/package.mjs --store` passed. Both **0.6.0** ZIPs contain 18 files, Manifest V3, the existing permissions, the official connection preset, and no environment files, tests or source maps. Root/workspace/manifest versions match. Local fixture checks do not replace the existing publication checklist for native permission prompts, Windows clipboard sharing and sessions between separate computers. No push or deployment was performed.

## Host panel options and 0.5.1 packages: October 1, 2026

Workspace TypeScript checks, all **141 Vitest tests in 15 files**, and the **8 Node test results** for CI/release behavior passed. Checks cover default-on and migrated panel visibility, persistence and restoration, host-only mode changes, current-document authorization, minimal page replies and inclusion of versioned release notes.

`npm run test:visual` and `npm run test:frames` passed in Chrome **154.0.8037.59** and Edge **154.0.4258.48**. The panel tests exercise trusted local mode selection, remote pointer/keyboard exclusion, untrusted-event rejection, errors, pending controls, independent hiding with preserved previews, hidden initialization, narrow layout and cleanup. Desktop and narrow panel screenshots were visually inspected.

The complete native **Chrome→Edge** session suite passed on the final 0.5.1 build, including panel mode synchronization with the host menu and guest, Hide panel, restoration through the menu, persistence across navigation, approved tabs and restarted sessions, root/embedded simulations, live questionnaires and session lifecycle checks. Initial runs exposed overly strict label matching and an immediate checkbox-state assertion in the test driver; the driver now waits for saved and rendered state after a real click. No product workaround was needed.

`node scripts/inspect-ui.mjs` passed seven UI scenarios with no page errors, including Show host panel in Settings and the active host menu. Those preference layouts were visually inspected. `node scripts/export-previews.mjs` refreshed the native HTML examples and verified exact geometry/styles, inert controls and scaling at 375, 768 and 1440 pixels. Evidence is under the ignored `tests/browser/.artifacts` directory.

`npm run package:store` passed. Both **0.5.1** ZIPs contain 18 files, Manifest V3, the existing permissions, `https://ghostpair.onrender.com` and external STUN, with no environment files, tests or source maps. Root and all workspace versions match the manifest. Peer protocol 4 is retained.

Before publication, Render Settings showed branch `main`, **Auto-Deploy: After CI Checks Pass** and health-check path `/ready`. Environment contained `DATABASE_URL` and `DATABASE_SSL_MODE`; secret values were not exposed. Both public `/health` and `/ready` returned 200. The existing configuration was preserved.

## CI and version releases: September 27, 2026

`npm ci`, workspace type checks, all **140 Vitest unit tests**, the **8 Node test results** for CI/release behavior, production compilation with `GHOSTPAIR_STORE_BUILD=1`, and `node scripts/package.mjs --store` passed. Actionlint **1.7.12** validated the workflow. Both ZIPs were inspected: each contains 18 files, Manifest V3 version 0.5.0, the public Render endpoint, and the required extension entrypoints/icons, with no environment files, source maps or tests.

The release checks cover the initial version, a new version, unchanged-version reruns, interrupted draft uploads, commit/tag conflicts, annotated tags, incomplete upload recovery, checksum mismatch, missing artifacts and API errors. The final gate was exercised with success, failure, cancelled, skipped and empty results; only success passes. These checks run as part of `npm test`.

Render was already running the current application with PostgreSQL variables configured and `/ready` as its health-check path. Both `/health` and `/ready` returned 200. Auto-Deploy was changed from **On Commit** to **After CI Checks Pass** and confirmed after reloading Settings. Browser and PostgreSQL integration suites were not rerun for this automation change; earlier evidence below remains historical, including its then-pending activation status.

## On-page host controls: September 27, 2026

All **140 unit tests in 15 files**, workspace TypeScript checks and production compilation passed. The added checks cover default visibility and migration, preference persistence in both modes, propagation across authorized frames, and rejection of changes from stale or unauthorized host documents.

`npm run test:visual` passed in Chrome and Edge, including the collapsible panel, mode updates, trusted local toggles, retained simulated answers while hidden, suppressed circles, errors, narrow layout and cleanup. Remote pointer/keyboard input and untrusted events cannot change panel preferences. Desktop and narrow panel screenshots were visually inspected. The native **Chrome→Edge** session suite also passed, including real panel-to-background preference updates in both modes and synchronization with the extension menu, followed by root/embedded simulations, live questionnaires, navigation and session lifecycle checks. Evidence is in `tests/browser/.artifacts/host-panel-*.png`, `visual-results.json` and the smoke results. No production deployment was performed.

## Audit cleanup: September 22, 2026

All **138 unit tests in 15 files**, workspace TypeScript checks and production builds passed after the audit cleanup. Seven deferred-promise helpers now use `Promise.withResolvers`; icon generation uses Node's `crc32` and produces byte-for-byte identical PNGs at all four sizes. The removed clipboard-schema test exercised an unused wire format; the active clipboard UTF-8 limit and incoming-data tests remain.

The complete documented browser suite passed on Chrome **153.0.8010.53** and Edge **153.0.4234.48**: capture authorization, DOM control, environment/package isolation, all three native session pairings, embedded-frame routing, 40 questionnaire comparisons, visual simulation, and the synthetic benchmark. UI inspection produced seven screenshots with no page errors; all seven were visually checked. Per-suite logs and results are in the ignored `tests/browser/.artifacts/audit-validation` directory.

PostgreSQL integration passed using Docker, including the shared storage contract, restart persistence, migration, dry run and conflict rollback. The Docker image build and container suite passed health/readiness, configured-port, privacy, origin and restart-identity checks. Both normal and store packaging completed for Chrome and Edge.

Before publishing `main`, Render Auto-Deploy was found set to On Commit, changed to **Off**, and verified after a page reload. The live service was still on `97f289c`; no production deployment was requested for this cleanup.

## Click visibility and page selection styles: September 20, 2026

The update retains extension version 0.5.0 and peer protocol 4. All **139 unit tests in 15 files**, workspace TypeScript checks and production builds passed. Tests cover default-on/explicit-off click preferences, legacy migration, persistence across restart and configuration propagation to authorized frames without a control revision change.

The visual suite passed in Chrome 153.0.8010.50 and Edge 153.0.4234.48. A separate page driven by real browser clicks provides the style oracle for four-answer radio groups, native checkboxes, hidden-input siblings, separate labels, whole-card selection, ARIA controls, pseudoelements and SVG. Checks compare selected and unselected styles, group-dependent CSS variables, dark themes, scaled geometry, open shadow roots and inherited host theme changes. Disabling circles immediately removes existing animations while buttons, text and choices remain active; re-enabling restores them. The fixture verifies unchanged original markup, values, focus and event logs.

Additional cases exercise inaccessible-CSS fallback and exclude copied handlers, custom-element construction and external CSS assets. Existing clipboard, local editing, IME and drag concurrency checks pass. The UI inspection passed seven screenshot scenarios, including the click toggle before and during hosting. Light/dark source-versus-simulation and preference screenshots were inspected. The embedded-frame suite passed in both browsers, and all 40 Live-control questionnaire comparisons passed.

The final complete native-session run passed **Chrome→Chrome, Edge→Edge and Chrome→Edge**, including root/embedded visual interactions with circles disabled, host editing, expiry, Live control and session lifecycle checks. Earlier runs timed out on the first Live-control click after authorizing a second tab. The native-visibility test driver now explicitly brings the guest viewer back to the foreground before clicking; it previously depended on focus left by host authorization. The final run passed all three pairings with this harness correction. No production focus or Live-control behavior was changed.

Evidence is under `tests/browser/.artifacts`, including `selection-*-simulated.png`, `selection-*-real.png`, `selection-*-dark.png` and the visual, frame and questionnaire JSON reports. These are controlled fixture results: inaccessible stylesheets, application-managed class changes, external image assets and closed widgets retain the documented fallback/compatibility limits.

## Environment and commands

Automated browser checks use Windows, Node.js 24, and Playwright with temporary profiles under `tests/browser/.artifacts`. They do not use installed personal profiles. Runs are headless unless explicitly documented otherwise; no argument suppresses native capture or debugging warnings.

```powershell
npm ci
npm run build
npm run typecheck
npm test
node tests/browser/tab-capture-probe.mjs
node tests/browser/dom-probe.mjs
node tests/browser/environment-check.mjs
npm run test:browser
npm run test:frames
npm run test:questionnaires
npm run test:visual
npm run test:postgres
docker build -t ghostpair:validation .
node tests/server/container.mjs
node tests/browser/benchmark.mjs
node scripts/inspect-ui.mjs
npm run package
```

Run a single pairing with `node tests/browser/smoke.mjs chrome:edge`. Override executable locations with `GHOSTPAIR_CHROME` and `GHOSTPAIR_EDGE`. Set `GHOSTPAIR_HEADED=1` for visible windows and optionally `GHOSTPAIR_INSPECT=1` to hold the synthetic session for one minute for inspection.

PostgreSQL integration uses Docker by default. If Docker is unavailable, point `GHOSTPAIR_TEST_POSTGRES_BIN` at a PostgreSQL installation containing `initdb`, `pg_ctl` and `postgres`, then run the same suite:

```powershell
$env:GHOSTPAIR_TEST_POSTGRES_BIN = 'C:\PostgreSQL\17\bin'
npm.cmd run test:postgres
Remove-Item Env:GHOSTPAIR_TEST_POSTGRES_BIN
```

Both modes create an isolated database with synthetic credentials, exercise the same storage/migration/restart checks, and stop it afterward. Native mode listens only on loopback and keeps its temporary cluster under `tests/server/.artifacts`; it never connects to a production database.

The harness loads an unpacked extension using `Extensions.loadUnpacked`, enabled only for the isolated browser process with `--enable-unsafe-extension-debugging`. Inspection runs omit Playwright's opt-in `--enable-automation` argument to inspect the ordinary toolbar; they do not suppress native capture or extension debugging indicators. The capture probe invokes `Extensions.triggerAction` against a browser **tab target** to exercise local extension authorization; it first verifies rejection without invocation. These test APIs are separate from the extension runtime. See [the CDP extension testing API](https://chromedevtools.github.io/devtools-protocol/tot/Extensions/) and [Playwright extension testing](https://playwright.dev/docs/chrome-extensions).

## Extension origins and Render preparation: September 19, 2026

**137 unit tests in 15 files passed**, together with workspace type checks and `npm run package:store` (production compilation plus both ZIPs). Origin coverage accepts two distinct valid IDs without configuration for registration, preflight and authenticated WebSockets; rejects web, absent, null and malformed origins; and preserves the explicit localhost development opt-in. Legacy origin configuration is ignored.

`node tests/browser/smoke.mjs chrome:edge` passed on Chrome 153.0.8010.50 and Edge 153.0.4234.48 with **different unpacked extension IDs** and no server ID configuration. The complete session fixture verified native video, embedded questionnaires, interaction cancellation, unchanged toolbar state and P2P continuity after signaling loss; 30 video frames rendered in its three-second sample. `environment-check.mjs` also passed.

`npm run test:postgres` passed against an isolated native PostgreSQL **17.10** instance, covering the shared SQLite/PostgreSQL contract, persistence, database restart, migration dry run, repeated import, conflict rollback and authentication with original credentials. Temporary binaries came from `@embedded-postgres/windows-x64@17.10.0-beta.17` in the ignored artifact directory; no runtime dependency was added. Docker Desktop failed to start because of an inaccessible stale socket, so the Docker image/container check was not rerun. An initial native run stalled on inherited Windows process pipes; the test runner now uses ignored stdio for native lifecycle commands, and the rerun passed.

Both 0.5.0 ZIPs contain 18 files and were independently checked for `https://ghostpair.onrender.com`, external STUN, the existing Manifest V3 permissions, and absence of environment files, source maps and test files. Public production defaults live in `.env.production`; local development mode retains the loopback defaults. No extension store submission occurred.

Render Auto-Deploy was changed from On Commit to **Off** and verified after a page reload. The live service remains on `cb06081`; publishing `main` prepares the next release without deploying it. PostgreSQL provider selection, live TLS/readiness/pairing and persistence across a Render redeploy remain pending. The agreed cutover will replace old ephemeral SQLite addresses once; no production migration was attempted. See [the activation procedure](deployment.md).

## Host editing and portable release: September 18, 2026

Version **0.5.0** retains peer protocol **4**. **134 unit tests in 15 files passed**, together with workspace TypeScript checks and production compilation. Local implementation commits cover independent durations, indicator-only choice previews, host text editing, PostgreSQL, deployment and packaging, with a separate correction for database URL precedence over TLS and timeout configuration.

Unit coverage includes legacy preference migration into both categories, independent expiration across frames, preserved settings and colors, and authorized single-use drag transfers. Transfers validate the session/document route, insert before deleting, reject replay and retain the source after insertion failure or navigation. Server tests cover asynchronous authentication capacity, disconnects, timeouts, shutdown during lookup, storage failure/recovery, grouped readiness and startup failure without fallback.

`npm run test:visual` passed on Chrome 153.0.8010.50 and Edge 153.0.4234.46, with a final rerun using Edge 153.0.4234.48. The fixture verifies indicator-only painting, unchanged original values, native host selection and typing, Unicode, synthetic clipboard event data, and native IME composition with queued remote input. A native drag is protected from expiration; a remote source edit after the read step causes the stale deletion to preserve the edited source. Clipboard event tests avoid reading or replacing the personal Windows clipboard. `npm run test:frames` passed on both browsers and `npm run test:questionnaires` passed all 40 Live-control comparisons.

Native WebRTC session checks passed Chrome→Chrome, Edge→Edge and Chrome→Edge. The final Edge pairings used Edge 153.0.4234.48. These include host edits and moves into previously untouched fields in root documents and embedded questionnaires, followed by the existing session, navigation and cancellation regressions. Root-document moves use native mouse dragging. For the cross-frame move the harness observes the actual dragstart token and delivers trusted CDP drag events to the destination, because Playwright's intercepted drag did not dispatch them there. The extension still performs the complete authorized transfer through its normal internal messages. These hooks exist only in the disposable test installation.

An initial combined smoke run timed out at the Live-control click in the second authorized tab; the isolated Chrome→Chrome rerun passed. The harness now waits for the destination URL in the received presentation before clicking the newly authorized tab, matching the other tab switches. Subsequent Edge→Edge and Chrome→Edge runs passed. This records the retry rather than describing the first batch as entirely successful.

`npm run test:postgres` passed against a real disposable PostgreSQL 17 Docker container. The same contract ran against SQLite and PostgreSQL, including concurrent registration limits, authentication and persistence. The integration also verified database restart, read-only dry run, repeated migration, exact preservation of all three columns, transaction rollback on a conflicting row, and authentication with the original credentials after migration. Test databases and credentials are synthetic. Verified TLS settings and rejection of contradictory URL options are unit-tested; a production CA/provider connection remains a deployment check.

Both Compose configurations validate. The image/container test checks `/health`, `/ready`, direct Node `/privacy`, denied origins, registration and authentication after restart, and the Docker health check with a non-default `PORT=9797`. Docker Desktop was started for local verification; no public service was created. `npm audit --omit=dev` reports no vulnerabilities in production dependencies; the build-stage install reports two moderate development-dependency findings, which remain outside the runtime image after pruning.

`npm run package` generated and inspected separate Chrome/Edge 0.5.0 ZIPs (18 files each), with Manifest V3, no added permissions, source maps, environment files or test instrumentation. `environment-check.mjs` passed root/workspace and process-precedence checks, private-sentinel exclusion, public build metadata, positive store ZIP generation in a disposable fixture and rejection of local endpoints, unexpected permissions and instrumentation. At that time, `npm run package:store` correctly rejected the development endpoint before building. The public-looking fixture domain tested validation only. The subsequent Render preparation below replaces these development package defaults. UI inspection passed seven scenarios with no page errors; the two preference groups and screenshots were inspected.

Still pending: actual publisher/contact/retention data, verified public STUN connectivity, managed PostgreSQL TLS/backup restoration and activation on Render, final screenshots, and the manual checks below. In particular, physical IME/clipboard gestures and cross-frame dragging between independent computers, profiles and networks require manual confirmation. Local automated fixtures do not establish these results or native Windows capture-indicator behavior.

## Adaptive simulation follow-up: September 17, 2026

**119 unit tests in 13 files passed**, as did workspace TypeScript checks, production compilation and Chrome/Edge packaging. Version 0.4.0 and peer protocol 4 remain unchanged: decimal lifetimes and accent colors are host-local preferences. Unit coverage accepts every tenth from 0.1 through 30, rejects invalid lifetimes/colors, checks a 500 ms inactivity deadline with interaction renewal, and preserves legacy preferences and custom colors across hosting/restarts.

`npm run test:visual` passed on Chrome 152.0.7977.78 and Edge 153.0.4234.32. New light/dark fixtures verify fonts, individual borders, padding, corner radii, transparent/translucent backgrounds, hidden native controls with visible labels, readable ARIA option cards, exclusive virtual radio groups, compact text-bearing controls, live theme/color changes and transformed geometry. Existing value/focus/selection/event isolation, password masking, scroll clipping, removal and cleanup checks still pass. Page screenshots were inspected, including the light/dark comparison and a custom-color theme update. The UI script passed seven screenshot scenarios and checks pre-session preferences, all five presets, a custom color and rejection of invalid decimal input.

Native-session checks passed Chrome→Chrome, Edge→Edge and Chrome→Edge, including custom-color changes visible in received WebRTC video while simulated text is preserved, plus 0.5-second expiry in root documents and embedded questionnaires. The first combined smoke run timed out checking a Live-control click in the second authorized tab on Chrome→Edge; the isolated Chrome→Edge rerun passed without an application change. This records the retry rather than treating the initial batch as entirely successful. `npm run test:frames` passed on both browsers, and `npm run test:questionnaires` passed all 40 Live-control comparisons.

These fixtures validate computed-style adaptation, not pixel-perfect reproduction of arbitrary real sites. Background images, complex pseudo-elements and advanced editors retain the documented limits. Existing multi-computer, native-permission and publication checks below remain separate.

## Visual simulation update: September 17, 2026

Version **0.4.0**, peer protocol **4**. **117 unit tests in 13 files passed**, as did all workspace TypeScript checks and production compilation. Packaging produces Chrome and Edge 0.4.0 ZIPs with the existing permission and bundle checks. Both participants must update; addresses, identities and connection settings remain valid.

`npm run test:visual` runs the production isolated controller on disposable Chrome and Edge fixtures. It verifies that visual clicks, checkbox/radio selections, Unicode editing, selection replacement, multiline text, basic contenteditable and password masking leave original form markup, values, focus, selection and page interaction events unchanged. A trusted-only button remains unactivated. Checks also cover geometry rebinding, clipping/scroll alignment, removed targets, long-text scrolling restricted to the overlay, optional notice duration/throttling, cleanup and rejection of input or installations from an older mode/generation.

The native WebRTC smoke suite passed for **Chrome→Chrome, Edge→Edge and Chrome→Edge**. It checks preview controls and text in received video pixels, confirms unchanged original fields and event counters, and exercises both root documents and cross-origin iframes. Manual clearing preserves the video presentation; temporary previews expire across frames. The existing form, navigation, clipboard-disabled, capture, interruption, reconnect and signaling-loss regressions explicitly select Live control.

The embedded-frame suite passed on both browsers, including virtual focus through nested frames, unchanged real focus/values and previews preserved through browser zoom. Existing frame permissions, replacement, reordering, scaling, cancellation and cleanup cases also passed. The separate Live-control probes passed their DOM checks and **40 questionnaire comparisons**.

The UI inspection produced six screenshots without page errors and exercised the new menu: Visual only is selected initially, notices are initially off, and temporary duration plus notice preferences can be changed. Screenshots of the host and received video were inspected. Reports and images are under `tests/browser/.artifacts`, including `visual-results.json`, `frame-control-results.json`, the smoke report and `visual-*-host.png` / `visual-*-viewer.png`.

An initial Edge integration run exited during startup, before any product assertion. Inspection showed that Edge's compatibility layer successfully exits the bootstrap process and relaunches the browser with the same disposable profile. The harness now waits for that profile's debugging endpoint after a successful bootstrap exit, retains nonzero-exit errors and allows additional bounded cleanup retries. Reruns passed; personal browser profiles are never attached to or changed.

These are controlled fixture results, not a guarantee of visual fidelity for arbitrary custom widgets or advanced editors. Visual only does not bypass trusted-input checks or invent application outcomes. Existing manual permission, native-indicator and multi-computer publication checks remain applicable.

## Questionnaire control update: September 12, 2026

Version **0.3.0**, peer protocol **3**. **111 unit tests in 13 files passed**, along with TypeScript checking, production compilation and packaging. The production ZIP checks still reject debugger permissions/calls, required test host grants, instrumentation, source maps and environment files. Both participants must update; installation identities and saved settings are preserved.

The questionnaire comparison suite passed **40 cases** across Chrome 152.0.7977.78 and Edge 153.0.4234.32. It compares the production DOM controller with browser input on disposable local pages: checkbox labels, radio selection, nested button targets, canceled pointer/mouse/click events, the first-legend disabled-fieldset exception, Space activation, radio/select arrows, disabled options, canceled keyboard defaults, implicit submission with its default submitter, and native required-field validation. Its trusted-only fixture deliberately accepts browser input and rejects the extension's synthetic click.

The session smoke suite includes the same questionnaire workflow at the top level and in an authorized cross-origin iframe. It exercises guest mouse and keyboard input over WebRTC, Unicode/repeated text, one commit per synthetic composition/paste sequence, a two-step questionnaire, nested-button gestures, and no submission on Escape, focus loss, pointer cancellation, lost capture or switching away from the viewer tab. The composition/paste cases do not access the system clipboard and do not establish real Windows IME compatibility.

The final production build passed the complete smoke suite for **Chrome→Chrome, Edge→Edge and Chrome→Edge**, including these questionnaires and the existing capture, navigation, authorization, reconnect and signaling-loss regressions. The separate embedded-frame suite also passed on both browsers, including nested and replaced documents, canvas/SVG, scrolling, isolated controllers, and capture cleanup.

Guest test browsers use the public `connectOverCDP({ noDefaults: true })` option with a new isolated profile to preserve actual tab focus and visibility; normal Playwright launches force pages to appear focused. The native process is closed at the end. This test-only connection does not add debugger access to the extension or suppress browser warnings. Explicit waits check that the viewer becomes hidden and that the host receives cancellation before continuing.

An initial native guest run was interrupted by Edge automatically signing a fresh profile into the Windows account. That incomplete run is excluded from the results. The harness now disables browser sync and writes [sign-in preferences](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/components/signin/public/base/signin_pref_names.cc) only in its new temporary profiles before launch, and uses bounded action timeouts. Existing user profiles and system policies are untouched.

Unit tests cover release barriers, canceled queues, late failure after a replacement presentation, control withdrawal/restoration, successful tab creation that changes the presentation, move coalescing, repeated text, rate/queue overflow, failed channel writes, rejected delivery to the host and resetting counters between sessions. Browser suites also verify the static `GhostPair` action title, empty badge and retained native capture.

Reports are written to `tests/browser/.artifacts/questionnaire-results.json`, `native-smoke-results.json`, and `frame-control-results.json`. These are local synthetic-page results, not evidence for an unspecified protected questionnaire. Sites requiring `Event.isTrusted`, native select popups and multiple-selection keyboard behavior remain unsupported. Native Windows toolbar visual inspection, real optional-permission prompts, and multi-computer checks remain on the publication checklist below.

## Embedded control update: September 8, 2026

**93 unit tests in 12 files passed**, along with TypeScript checking, production compilation and packaging. The production ZIP checks still reject debugger permissions/calls and test-only content.

The real-extension frame suite passed on Chrome 152.0.7977.78 and Edge 152.0.4191.66, using independent host/guest profiles, local signaling and WebRTC. It exercises same-origin, cross-origin and nested frames; identical-URL siblings; dynamic insertion; frame replacement and state-preserving reordering; child focus, Unicode text and scrolling; frame borders/padding/scaling; canvas clicks and canceled wheel events; SVG clicks and single checkbox activation. A restricted data frame leaves the video and permitted siblings usable. Control withdrawal, pause and stop release/dispose child controllers. Page JavaScript cannot see the isolated controller or control it through `postMessage`.

The suite checks `chrome.action.getBadgeText()` is empty, the action title remains `GhostPair`, and native capture is active. Results are in `tests/browser/.artifacts/frame-control-results.json`. Unit tests additionally exercise injection denial, stale route verification, pending input cancellation, original-document key release, and late installation cleanup. Tab tests distinguish child loading from top-document navigation and reject pending actions across control withdrawal/restoration.

The existing session smoke suite also passed Chrome→Chrome, Edge→Edge and Chrome→Edge. Visible Chrome→Chrome and Edge→Edge runs passed. **Native-toolbar visual inspection remains unverified:** Computer Use stopped because automatic policy review could not confidently determine the browser window URL. No alternative screenshot mechanism was used to bypass that restriction. The API assertions and package inspection are not substitutes for native-toolbar visual evidence.

Tests use synthetic local pages, not unspecified real failing sites. Sites that require trusted input, inaccessible frames, native pointer capture/dragging, and advanced editors remain compatibility limits.

## Migration evidence: September 7–8, 2026

**82 unit tests in 11 files passed**, along with TypeScript checking, compilation and packaging. The package checks reject debugger permissions/calls, required test host grants, instrumentation, source maps and environment files. Development packages are `ghostpair-chrome-0.2.0.zip` and `ghostpair-edge-0.2.0.zip`.

The new capture primitive probe passed on both installed browsers:

| Check | Chrome 152.0.7977.78 | Edge 152.0.4191.66 |
| --- | --- | --- |
| Reject capture before local extension invocation | Passed | Passed |
| Obtain an authorized stream ID and consume it in offscreen | Passed | Passed |
| Retain two live authorized tab streams simultaneously | Passed | Passed |
| Keep authorized capture across a cross-origin navigation | Passed | Passed |

Results are written to `tests/browser/.artifacts/tab-capture-probe.json`. The separate migrated integration suite also passed:

| Integration scenario | Chrome → Chrome | Edge → Edge | Chrome → Edge |
| --- | --- | --- | --- |
| Eight-character authentication and wrong-password notification dismissal | Passed | Passed | Passed |
| Native video, DOM clicks, Unicode, deletion, textarea editing and nested scroll | Passed | Passed | Passed |
| Zoom, resize, pause and view-only mode | Passed | Passed | Passed |
| Tab dialog validation, Escape and focus restoration | Passed | Passed | Passed |
| Pending approval, two authorized tabs, source switching and release | Passed | Passed | Passed |
| Cross-origin navigation and current-generation input | Passed | Passed | Passed |
| Host stop, guest disconnect, reconnect, viewer reload and singleton ownership | Passed | Passed | Passed |
| Preserved identity/address, P2P after signaling loss and final capture release | Passed | Passed | Passed |

The DOM probe separately exercised native input setters, checkboxes, basic contenteditable editing, inaccessible-frame errors, sender isolation and listener disposal in both browsers. Resize rejects input locally before the service worker responds. This probe stubs runtime messaging and does not validate extension permissions.

The environment check builds disposable extension copies from root and workspace directories, verifies process-variable precedence and confirms that private sentinel values never enter the bundle. It also checks server root-file resolution from both directories. Unit tests cover missing files, invalid configuration, saved settings/reset, password boundaries, notification IDs, five-capture limits, permission revocation, cancellation during acquisition, delayed old media/control negotiation and pending-operation cleanup.

Chrome→Chrome and Edge→Edge also passed with **visible windows** on September 7. However, Computer Use blocked inspection of the native toolbar because it could not confidently determine the window URL. The absence of debugger permission/calls is verified in the package; visual absence of the extension debugging banner and appearance of native consent indicators remain **unverified**. No browser-chrome screenshot was accepted as evidence. Separate UI screenshots use mocked extension APIs and validate page layout only.

The integration manifest grants HTTP/HTTPS host access to avoid headless permission dialogs. Capture still requires native extension invocation. Actual optional-permission approval/denial and native cancellation UI remain manual checks. Results and page screenshots are in `tests/browser/.artifacts`, excluded from Git.

## Synthetic performance comparison

The benchmark rebuilds MVP commit `3ff895e` in a disposable directory using current locked dependencies. Both variants use Chrome loopback, a 1280×720 source containing moving rectangles updated at 30 Hz, three seconds of warmup and a five-second sample. Instrumentation is added only to disposable test copies. See `benchmark-results.json` for raw measurements.

| Measurement | MVP CDP/JPEG | Native tabCapture/WebRTC |
| --- | --- | --- |
| Video payload rate | 3.90 Mb/s | 0.49 Mb/s |
| Rendered frames per second | 11.57 | 21.69 |
| Combined browser CPU time over the sample | 8.36 CPU seconds | 8.45 CPU seconds |

These September 8 results show higher frame rate and lower video payload traffic for this animation, without demonstrating lower CPU use. Counts are data-channel video payload for the MVP and inbound video RTP payload for the replacement; network overhead is excluded. CPU time sums host/guest browser processes present at both samples and can exceed elapsed time on a multicore machine. This short local sample is not a controlled hardware study or a claim about arbitrary pages. Memory, interaction latency and long-session behavior were not measured.

## Historical MVP evidence: September 6, 2026

The previous implementation passed 48 unit tests, type checking, compilation, and local Chrome→Chrome, Edge→Edge, and Chrome→Edge integration using Chrome 152.0.7977.78 and Edge 152.0.4191.66. Those results covered the former CDP/JPEG capture and input path. They do **not** validate the replacement tabCapture/WebRTC/DOM implementation.

Historical integration exercised authentication, image delivery, clicks, Unicode input, zoom and resize, pause, control withdrawal, tab operations, and termination. It continued operating over P2P after signaling stopped. The signaling Docker image built and its health endpoint returned `200` with `{"status":"ok"}`; Compose configuration passed locally. No public domain was deployed. Development ZIP contents were inspected at that time.

Historical reports, when retained locally, are under `tests/browser/.artifacts`. Artifacts are excluded from Git. A passed offscreen clipboard-document creation check demonstrates API availability, not real Windows clipboard synchronization.

## Automated acceptance coverage

Integration connects independent browser processes and profiles to the real local signaling server using production extension JavaScript. Data remains synthetic. The test manifest grants host permissions to avoid headless permission dialogs; actual permission prompts and revocation remain manual checks.

Use SQLite in memory and temporary local ports. The local STUN fixture implements Binding only, never TURN. Connections on one machine do not establish NAT traversal or connectivity between computers. No public STUN service is used unless explicitly configured through `GHOSTPAIR_TEST_STUN`.

Required migration scenarios:

- Root and workspace `.env` loading, process-variable priority, missing files, invalid values, saved-setting preservation/reset, and exclusion of server-only values from extension bundles.
- Rejection of 7-character and 257-character passwords; successful authentication with 8 characters and existing longer passwords.
- Full-page guest connection, wrong-password handling, reconnecting after either participant ends the session, no duplicate viewer, and termination on viewer close or reload.
- Dismissal of local and shared notification occurrences, including later identical text; tab dialog validation, Enter/Escape, focus, and creation failure.
- Per-tab authorization, approval for a remotely created tab, five-tab capture limit and release, cross-origin navigation, and switching between authorized tabs.
- Basic Unicode editing, DOM clicks, scroll containers, zoom and resize, pause, and control withdrawal. Reject stale document, tab, and presentation-generation input.
- Delayed old signaling/video messages must not restore an obsolete presentation or enable input. Termination must release streams, connections, clipboard polling, and queued actions.
- Packaged manifest and JavaScript must contain no extension debugger capture implementation or test-only permissions.

The system clipboard is disabled in headless integration. Windows clipboard access is not isolated by browser profile; automated runs must not read or overwrite real clipboard contents. Memory-adapter unit tests cover synchronization logic separately.

## Checks still required before publication

- On two authorized computers, test Chrome↔Chrome, Edge↔Edge, and Chrome↔Edge on LAN and separate networks. Include a network blocking direct connectivity and verify the error after 30 seconds.
- In visible Chrome and Edge windows, inspect native capture indicators, absence of an activity badge, and absence of an extension debugging banner. Exercise optional permission approval, denial, revocation, native cancellation, and fresh local authorization.
- With synthetic text in two controlled Windows clipboards, test bidirectional copying without focus, Unicode, the 256 KiB limit, simultaneous changes, and no polling after disabling or ending.
- Check forms, contenteditable regions, rich text editors, cross-origin iframes, shortcuts, selection, and IME. Record synthetic-event compatibility limits instead of treating all browser interactions as supported.
- Test Windows scaling, minimization, display changes, moving tabs out of the authorized window, and unsupported internal pages.
- Run 30-minute sessions and measure CPU, memory, video bandwidth, frame rate, and interaction latency against the MVP under the same workload. Targets are under 300 ms interaction latency on LAN and text synchronization within 1.5 seconds. These targets are not measured results.
- Repeat signaling interruption between two computers; interrupt the direct link and verify that a fresh connection attempt is required.

Local automation does not replace visible-browser validation, multi-computer testing, performance measurements, or store review.
