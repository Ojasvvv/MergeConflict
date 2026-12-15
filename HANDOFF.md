# Merge Conflict handoff

**15 December 2026 · Production build · [Deployment instructions](DEPLOYMENT.md)**

## Start here

Merge Conflict is a developer-themed combination game. The player starts with Electricity, Logic, Human and Time. They can drag cards together or tap two inventory items to discover new ones. The priorities are fast answers, meaningful combinations, a responsive board during slow requests and an uncluttered phone layout.

| Current state | Where to look |
|---|---|
| **Project** | [Ojasvvv/MergeConflict](https://github.com/Ojasvvv/MergeConflict) on branch `main`. Work from the repository root. |
| **Local app** | [Open the game](http://127.0.0.1:3091). Refresh any tab still showing a cloud switch. |
| **Deliverables** | Web application, standalone HTML, recipe index, database setup, source documentation and media. |
| **Server configuration** | `.env.local` beside `package.json` in the working project. Credentials are private and excluded from the archive. |
| **Online recipes** | The server uses Cerebras for new free-play pairs. The browser never holds credentials. |
| **Offline play** | The built-in recipe book, hints, all challenges and personal saves work without an internet connection. |
| **Deployment** | Local production build verified. The configured public URL is [mergeconflict.ojasv.tech](https://mergeconflict.ojasv.tech/). Its release-time HTTP check returned 404. Check host mapping before announcing launch. |
| **Main open problem** | Fresh server responses have taken roughly 0.9–2 seconds in recent samples. The 10 ms target is realistic for many local merges on the development machine. Quality on unfamiliar pairs still varies. |

**Current release.** Cerebras is the only cloud generator. The configured web app uses it automatically for unsolved pairs. The provider picker and cloud toggle are gone. The server accepts five optional key slots for rotation and failover. Old saves lose the provider and cloud switches on load or import. Discoveries, pins and local trophies survive. Previously generated database records were cleared for launch at the owner’s request. A local save is independent of that reset.

**What changed visibly.** The header links to GitHub and the coffee page. Sound effects are controlled only in Settings. Settings contains theme, sound, discovery sparks, save transfer and help. The long discovery path is numbered, with a fixed title and copy button around a scrollable list. Dark cards carry their original ingredient color in the type and border. A dismissible notice explains provider outages and offers a voluntary coffee link. Copy, drafts, supported device shares and portrait artwork promote the configured game URL.

**Next useful work.** Confirm the public host serves the application. Measure uncached cloud latency using the new Server-Timing fields and compare independently rated outputs for unfamiliar pairs. Test a real phone. Avoid tuning individual pairs as the main quality strategy.

## How to use this handoff

This is a snapshot of the shipped local build on 15 December 2026, India time. File and function names are relative to the working project. The Markdown in the project root is the working copy. A separately distributed copy cannot update the running game.

| If you have… | Start with… |
|---|---|
| Two minutes | [Resume checklist](#resume-checklist) and [What to preserve](#what-to-preserve) |
| A pair that seems broken | [Worked examples](#worked-examples), then [Troubleshooting](#troubleshooting) |
| A missing save or board regression | [State and persistence](#state-and-persistence) and [Mobile checks](#mobile-checks) |
| A provider or database error | [API contracts](#api-contracts), [Database operations](#database-operations) and [Recipe validation](#recipe-validation) |
| An award or share problem | [World firsts and sharing](#world-firsts-and-sharing) |
| A recipe quality or speed question | [Recipe validation](#recipe-validation) and [Measured performance and diagnostics](#measured-performance-and-diagnostics) |
| A new machine or a release to prepare | [Running and resuming](#running-and-resuming), [Deployment guide](DEPLOYMENT.md), [Verification and safe tests](#verification-and-safe-tests) and [Release checklist](#release-checklist) |

### Resume checklist

1. Confirm the shell is in the Git checkout or extracted source directory. The app root contains `package.json`, `app/page.jsx`, `schema.sql` and `build-index.mjs` together.
2. Check the current server without crafting anything. An old tab may have an older React bundle, so refresh after a rebuild. Preserve the same origin if investigating a save.
3. Establish which mode the player is in. Offline file, unconfigured web free play, configured web free play and challenge runs all have different resolution rules.
4. Reproduce the symptom on a clean profile using fixtures before touching persistent data. Export the player's progress before a replacement import. Never clear someone’s storage to reproduce a bug.
5. Use a separate database for write checks. Even a database-only instance can accept a real trophy claim.
6. After changing source, regenerate the affected builds, compare the new output with the previous build and synchronize the delivery copies. Keep the previous source revision available for rollback.

```bash
cd MergeConflict
pwd
node --version
npm --version
curl --fail --silent --show-error --max-time 5 http://127.0.0.1:3091/api/first
```

A connection error means the local process is unavailable or listening elsewhere. A valid configuration response proves the route is serving requests. It does not submit a claim or send a recipe request. Keep one production process on port 3091. Use a separate extracted copy for a parallel dev or test build so both processes do not write the same `.next` directory.

### What to preserve

| Product decision | Why it matters | Acceptance check |
|---|---|---|
| Server-controlled generation | A recipe must have the same source for every player. | There is no provider picker. The server rejects request overrides and uses the same service for recovery. |
| Automatic online generation | Players can start without configuring a service. | A fresh save on a configured server can make a craft POST without entering Settings. The standalone file works with networking disabled. |
| Clear outage feedback | The player needs to know which pair failed. | On a fresh save, a failed Logic + Runtime Error request leaves both cards available and shows the service notice. Retrying works. |
| Shared outcomes remain stable | A prompt change should not silently rewrite old discoveries. | Reverse the ingredients. Packaged and saved answers still win. The same successful shared row can serve other players. |
| Keep the board usable | A remote call can outlast several actions. | Make a built-in merge, search and use hints during two pending jobs. Replies can arrive in reverse order. |
| Keep the phone screen clear | The board needs room for the player’s next action. | No recent-discoveries panel or item descriptions. Labels use spare width. The award can be reopened after automatic dismissal. |
| Preserve progress | The same game can have several browser origins, plus an offline copy. | Import an exported fixture in a disposable profile. Compare discoveries, pins, wins, extra cards and sound preference. |
| Judge quality separately from speed | A quick but unrelated answer feels broken. | Track useful answers, abstentions, errors, repeats and latency for the same pair set. |

### Why the game has two paths

Fixed rules make challenge routes reproducible, let people play offline and avoid round trips for known combinations. New online combinations extend that catalog for everyone. A failed request leaves a pair open for another attempt. Existing saves retain previously discovered cards and their artwork.

The build script prepares hint paths in advance. The client only materializes the ones a player opens. It coalesces camera saves, renders a limited inventory window and keeps pending recipe requests separate from the current selection.

## Running and resuming

The app is JavaScript and JSX on Next.js 16.5.1, React 19.3.1 and Node.js. The two server routes use Neon PostgreSQL. The main Git remote is `https://github.com/Ojasvvv/MergeConflict.git`. Back up changes before replacing generated artifacts. Read `AGENTS.md` and the relevant installed Next.js guides in `node_modules/next/dist/docs/` before editing.

Use Node.js 24 for deployment. A clean install built successfully with Node.js 24.24.0. The development machine used Node.js 26.8.1. On a fresh extraction run `npm ci`. For development run `npm run dev` and use the address Next prints. To run the production build when port 3091 is free, use the following commands.

```bash
cd MergeConflict
npm run build
npm start -- -H 127.0.0.1 -p 3091
```

Run the `cd` command from the parent of a fresh clone. If already at the project root, skip that line. Keep the same origin and port to see an existing save. Browser storage differs across 127.0.0.1, localhost, file URLs, profiles and devices. Settings → Export save and Import save transfer progress. Opening `Merge Conflict.html` directly gives a self-contained offline game. Rebuild it with `npm run offline` after source changes.

### Environment and database

Use `.env.example` as a template only on a fresh install. Preserve any existing `.env.local`. Restart the server and refresh the browser after environment changes. Keep API keys, connection strings, request headers, claim tokens and raw upstream errors out of chat, logs, client bundles and archives.

| Server variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection for recipes, quotas and world firsts. Run `npm run db:setup` on a fresh database to create tables and seed milestones. The current database is already initialized. |
| `CEREBRAS_API_KEY` | Enables online recipes when the database is configured. |
| `CEREBRAS_API_KEY_2` … `CEREBRAS_API_KEY_5` | Optional server-side alternatives. The unnumbered key is slot one. `CEREBRAS_API_KEY_1` is accepted when the unnumbered key is blank. Duplicate and empty values are skipped. |
| `DAILY_LIMIT` | Shared cloud attempt budget. Current setting and default are 500 per UTC day. Retries count. |
| `SITE_URL` | Optional public HTTPS game address for sharing. Localhost is filtered out. |

Check `GET /api/first` for public configuration. At handoff it returned `{"site":"https://mergeconflict.ojasv.tech/","enabled":true,"cerebras":true}`. These flags indicate configuration. They do not check live inference, quota headroom or database connectivity. The settings screen never shows a provider control. If the web app unexpectedly runs locally, check the origin, configuration response, key and database URL.

## Code map

| Files | Responsibility |
|---|---|
| `app/page.jsx`, `app/panels.jsx`, `app/style.css`, `app/pixels.jsx` | Game state, board, input, inventory, settings, notifications, panels and pixel art |
| `app/game.mjs`, `app/products.mjs`, `app/cross.mjs` | Authoring data and combination rules. |
| `build-index.mjs`, `app/recipe-index.json`, `app/engine.mjs` | Compile and load the description-free numeric recipe index and paths. Dev, build and offline scripts regenerate the index. Edit the sources, then rebuild. |
| `app/extra-cards.mjs` | Preserves 122 names and emoji used in existing saves. This file contains no recipe pairs. |
| `app/api/craft/` | `route.js` handles shared recipes, `cache.mjs` handles leases and caching, `quality.mjs` builds prompts and validates cards, `providers.mjs` pins Cerebras, `cerebras.mjs` handles transport and cooldowns |
| `app/upgrade-save.mjs` | Migrates old saves, strips obsolete metadata and repairs the early RegTest result |
| `app/milestones.mjs`, `app/api/first/`, `app/achievement.jsx`, `app/award-art.mjs` | Award eligibility, claim replay, public configuration, sharing and social artwork |
| `schema.sql`, `setup-db.mjs`, `catalog.mjs` | Database tables and milestone seed |
| `offline.mjs`, `README.md`, `DEPLOYMENT.md` | Standalone build, player guide, stack, architecture and hosting |

The packaged game has 5,273 items, 53,947 explicit recipes, 42 challenge goals and 180 built-in milestones in nine categories. Every accepted online discovery can also win a world first. The last exhaustive audit checked 13,904,901 unordered pairs, including self-pairs. Rules and explicit recipes produced 4,044,425 successful combinations and zero dead-end items. This audit covers deterministic behavior.

## Worked examples

A fresh save and an existing collection can take different paths. Use these examples to identify the source of a result.

| Pair or sequence | Observed behavior | What it verifies |
|---|---|---|
| Electricity + Human | Idea | A built-in result. A cloud request here indicates a routing regression. |
| Logic + Logic | Math | The packaged engine supports pairs with twice the same ingredient. |
| Logic + Time → Algorithm, Algorithm + Logic → Code | Code in two merges | The first playable challenge has five moves. Three spare moves come from the challenge constructor. |
| Code + Electricity → Runtime, Code + Runtime → Runtime Error | Runtime Error | This uses the two earlier Code steps. |
| Logic + Runtime Error | No built-in match | This is an online request for a fresh player with no snapshot hit. Offline players get feedback. |
| Human + Logic → Brain, Brain + Human → Developer, Brain + Developer → Rubber Duck | Rubber Duck | A deterministic path to one of the ingredients from the original failure report. |
| Rubber Duck + Zombie Process | An earlier online game returned Duck Debugging. | Zombie Process has no built-in path. A fresh shared database may need both the ingredient and its recipe. |
| Regression + Test | Regression Testing | Deterministic override plus a targeted migration for saves that once received RegTest. |

This read-only check lists built-in answers. It can run in a fresh checkout.

```bash
node --input-type=module <<'JS'
import { combine, key } from "./app/engine.mjs"
for (const [a, b] of [["Logic", "Time"], ["Logic", "Runtime Error"], ["Burnout", "Burnout"]]) {
  console.log(key(a, b), combine(a, b) ?? "No built-in match")
}
JS
```

### Why a visible result can differ across devices

The packaged answer is universal for a given build. After that, a saved cloud answer in `data.extra` takes precedence in free play, even on an unconfigured server. A second device may lack that save. With a configured web server, it may know a shared answer from the snapshot, or look it up on the server. Browser saves are independent across origins and devices.

The snapshot is a bounded list sorted by pair. It is fetched on web mount alongside the configuration request. The 60-second lifetime applies to server and HTTP caching. The client does not poll every 60 seconds. A recipe absent from the list may still exist in Neon. Reloading, changing origins, switching profiles or opening a file can change which stages have data.

## Deterministic engine

### Authoring and generated files

`app/game.mjs` is the authoring entry point. It exposes recipes, art, starter names, goals, jokes, paths and authoring helpers. Product families and their interactions are assembled with `app/products.mjs` and `app/cross.mjs`. Only the names, artwork, recipes and lookup data needed for play enter the index.

`build-index.mjs` expands the content ahead of play. It constructs an ordered name list containing starters followed by art keys. It assigns numeric IDs, encodes recipe triples and path references as little-endian unsigned 16-bit integers and serializes the packed data as base64. It asserts that every encoded value is an integer from 0 through 65,535. Paths contain recipe row numbers as well as counts. Watch both the number of cards and the highest referenced recipe row when expanding the game.

| Compiled component | Current snapshot | Read by |
|---|---:|---|
| Names including starters | 5,273 | Fixed lookup, art and route resolution |
| Explicit triples | 53,947 | Fixed pair map and suggestions |
| Product family roles | 34 | Product owner and effect tables |
| Product families | 138 | The flattened family data contains 4,692 IDs across 34 roles |
| Same-family link keys | 594 | Family interaction resolution |
| External effect keys | 254 | Actions that may also occur on shared or expansion cards |
| Cross-family rule keys | 156 | Cross-product combinations |
| Playable goals | 42 | Challenge routes and hints |

In `app/engine.mjs` the numeric lookup key is `min(i,j) × catalogSize + max(i,j)`. Its value is the result ID. This ID stays internal to the compiled bundle. Saves, history, SQL rows and milestone proofs use titles and the public `key(a,b)` function instead. It joins exact titles with a vertical bar after string comparison. Avoid locale sorting, case folding or slug normalization for pair keys. Slugs serve a different purpose in the cloud element table.

`combine` checks explicit rows before product rules. A pair with no product-family member can stop after the fixed lookup. If a product participates, the partner can contribute a family role or a recognized action. Separate cases handle cross-family rules, base product plus action and interactions inside a family. The code handles swapped inputs and avoids some identity results. Test both input orders, including a self-pair and a recognized action outside the packaged name list.

`pathFor` builds offsets from the packed step table and materializes a requested path once. Challenge paths are prepared for the goal list. A missing path for a generated card does not imply the save lost it. The precomputed path table covers packaged goals. The discovery detail instead uses the recorded history to reconstruct how that player actually made a card.

### Hints, progression and challenge rules

- A challenge or selected free-play target uses the first path step whose two ingredients are owned and whose result is missing. Hints place two marked tiles, reframe the camera and clear the search. The marker belongs to those tile IDs.
- With no target, `nextMove` looks at the focused item or up to ten recent items. It rotates the starting partner randomly. `suggest` then scans explicit rows from a randomized offset and deprioritizes repetitive product variants when a preferable result exists.
- Discovery sparks run only for a held item in free play with sparks enabled. They check `combine` against known inventory and mark potential new packaged results. A missing sparkle says nothing about a possible cloud answer.
- A run begins with starter inventory and a move limit of `path length + 3`. Successful merges, including repeats, count toward that limit. A failed attempt does not increment it. Hitting the goal on the final move wins. Runs use the built-in engine so network availability does not affect solvability.
- Completing or leaving a run restores the free-play camera and inventory. A won goal is added to `wins` once. Its intermediate items stay in the run. Eligible milestone claims are independent of the free-play inventory.
- Level progress counts unique free-play discoveries beyond the four starters. The first three promotions occur at 3, 7 and 12. Later thresholds are 30, 60, 100, 200, 350, 600, 1,000, 2,000, 3,500 and 5,000. A new result increments the discovery chain, and a successful repeat resets it. There is no countdown timer on the chain.
- A collection completes when all its named items are owned. If a single craft also crosses a level threshold, collection feedback takes precedence over the promotion toast. The level itself derives from inventory and still updates.

### Editing content without breaking existing saves

1. Decide whether the change belongs to a deterministic recipe, a product rule, a challenge, a milestone or a presentation label.
2. Treat public titles as durable identifiers. Changing a title affects pair keys, paths, history, pins, goal names, claim replay, and art. Plan a targeted migration and old-save fixtures before a rename.
3. Change the authoring data and rebuild with `node build-index.mjs`. Check each edited pair in both directions against `app/engine.mjs`.
4. Confirm that every new goal has a path and that a new card has useful follow-ups. If editing a milestone category, review `catalog.mjs`, `app/milestones.mjs` and the database seed together. Existing awards need an explicit preservation plan.
5. Rebuild the web and offline versions. Check that archived saves still load, reverse pairs still agree, labels fit and the item is findable in search and discovery history.

## How a merge works

1. An unordered pair uses sorted titles joined by `|`. Packaged rules run first. Challenge runs use these rules exclusively and keep their own board, move budget and inventory. End run restores free play.
2. Free play checks the current save for previously accepted cloud cards. On a configured server, it also checks a background snapshot of up to 512 completed shared recipes from `GET /api/craft`. The snapshot is cacheable for 60 seconds and never unlocks a card by itself.
3. Offline or unconfigured free play offers a hint when no rule or saved result matches. Online play posts only the two titles to `/api/craft`. The route rejects provider overrides.
4. The server checks inputs, deterministic rules and a process cache. The cache coalesces simultaneous requests for either order and holds up to 2,048 settled results. Successes last one hour. Settled misses last 30 seconds. Transport failures remain retryable.
5. One Neon statement validates ingredient names, applies a 24-per-minute IP bucket, checks stored recipes, acquires a 12-second lease if necessary and reserves the first attempt against the daily quota. Another worker can wait up to 5.5 seconds for the same result. Successful recipes persist in `mc_recipes` and `mc_elements` before the response. Rate and daily counters live in `mc_quota`.
6. Cerebras receives the sorted pair, a short system prompt, JSON mode, temperature 0.4, `reasoning_effort=none` and a 96-token completion cap. It proposes two short names with one emoji each. Validation checks names, aliases, emoji, repeated ingredients and weak word blends. The first acceptable card wins. New cards contain only name and emoji. Inserts use an empty string for the existing required description column. An ordinary craft never replaces an existing successful pair.
7. A rejected output, malformed JSON or timeout may receive one shorter retry within a five-second generation budget. The first request has up to 2.2 seconds and the retry up to 2.6 seconds. HTTP 429 respects Retry-After with a 60-second default. Auth errors cool down for five minutes. Temporary transport and server failures generally pause for ten seconds. Cooldowns are per process.
8. On a settled miss the player sees a hint and the browser can skip another request for 30 seconds. An operational failure shows an outage message and leaves the pair immediately retryable.

**Concurrency matters.** The client accepts up to four distinct pending pairs and suppresses duplicates. A fifth built-in or cached pair can still resolve immediately. Other pairs receive a brief busy message. Each request has an 8.5-second browser timeout. Late responses use current state and can add a discovery without disturbing cards the player has moved, used or selected. Clearing, undoing, importing a save, or starting a challenge invalidates pending changes. A server request already accepted may still finish. Keep inference out of pointer movement and inventory spark calculations.

## UI, progress and sharing

- Collections and World firsts have a back arrow that restores the previous panel, search, scroll position and focus. Close and Escape return to the board.

- On phones, the gear opens Settings, the trophy opens Challenges and the book opens Discoveries. The overflow menu holds zoom and clear. Keep undo, hints, arrange and fit easy to reach. There is no recent discoveries panel on the main screen.
- Labels use the available width before wrapping. The board and inventory both kept “Reminder App Invoice” on one line without overflow at a 375 px viewport. Item descriptions have been removed from gameplay, new saves and recipe responses.
- The board memoizes cards, draws pixel art with one path per color and batches redundant viewport saves. Repeated inventory taps place separate copies. Dragging moves a card independently.
- IndexedDB through `idb-keyval` stores the save under `mc1` and anonymous award retry tokens under `mc-first:<name>`. A session marker `mc-exit` protects free play when a player exits a challenge and reloads immediately.
- World firsts are independent of provider availability. The web app sends an eligible title, anonymous token and recipe ancestry to `POST /api/first`. The server replays the path and records a single winner per eligible item in `mc_world_firsts`. A retry with the same token can recover a win. `GET /api/first?claimed` lists all claimed titles. The trophy panel requests only the built-in standings via `GET /api/first?claimed=milestones` and adds online titles from the player’s checked results and wins. Each database has its own race. The offline file cannot submit claims.
- A world-first notice appears on confirmation and lasts up to five seconds of uninterrupted play. Reopen a win from Discoveries → World firsts. Sharing supports text, drafts, square posts and portrait PNGs. Device support determines whether the image opens a share sheet or downloads. A reachable public HTTPS `SITE_URL` adds the link. The offline build reads the public address during bundling. The web app uses the configured URL and falls back to a valid public HTTPS origin. Setting a URL does not deploy the app.

## State and persistence

### Which state owns what

`Home` in `app/page.jsx` holds the game. React state drives rendering. Mutable refs keep the current game, gesture and in-flight requests available to asynchronous callbacks. The code uses `state` as a local alias for React’s `useState`. There is no external state service.

| Field or ref | Meaning | Important behavior |
|---|---|---|
| `data.game` | Durable free-play state | Remains available underneath a challenge |
| `data.run` | Optional challenge state with `goal` and `limit` | When present, `g = run || data.game` selects the run for board actions |
| `items` | Ordered list of unlocked names | Unique names determine progress. Removing a tile leaves the name available. |
| `tiles` | Instances with `id`, `name`, `x`, `y` | Several instances can share a name. Compare IDs when deciding whether a pending merge still owns a tile. |
| `history` | Array of `{k,c}` entries | One recorded outcome per distinct pair. Different pairs may produce the same name. This supports traces and award ancestry. |
| `count`, `chain`, `best` | Successful merges, current discovery streak and best streak | Repeat merges count. The chain counts new discoveries. |
| `first` | Legacy array in fresh game/run objects | The import validator still expects this array. Award ownership uses separate fields. |
| `extra` | Pair key to accepted cloud card | Stores the title and emoji from an accepted response or a used snapshot card. The whole snapshot stays in memory. |
| `wins`, `pins`, `target` | Won goals, favorite names and optional collection target | Pins support the inventory favorite filter. A completed target stops directing hints. |
| `sound`, `dark`, `sparks` | Persisted preferences | Fresh sound is on. Sparks are enabled unless explicitly false. Cloud routing is automatic when configured. |
| `checked`, `awards` | Processed titles and won-name to earned-time mapping | A checked title can be a loss. Only a verified win enters the award map. |
| `viewport`, `lastFreeView` | Current camera and the pre-challenge free camera | Autosave attaches camera state. Export serializes the current game data object, so do not depend on an exact camera round trip. |
| `latest.current`, `completeCraft.current` | Most recent state and completion callback | Protect against stale closures while another job, search or gesture is active |
| `requests.current`, `jobs` | Map of live jobs and renderable list | The map owns cancellation and deduplication. The list drives pending feedback. |
| `shared.current`, `misses.current` | Shared snapshot and temporary pair suppression | Memory-only. Confirmed misses are bounded to 256 client entries and expire after 30 seconds. |
| `past.current` | Undo stack | At most 30 prior tile arrays. Undo restores board positions and instances. It does not revoke discoveries, challenge moves, trophies or shared data. |

A save fixture has the following representative shape. This deliberately abbreviated illustration omits live tokens, full starter tiles, preferences and camera state. Generate a real fixture from Settings for an import test.

```json
{
  "game": {
    "items": ["Electricity", "Logic", "Human", "Time", "Idea"],
    "tiles": [{"id": 0.25, "name": "Idea", "x": 0, "y": 0}],
    "history": [{"k": "Electricity|Human", "c": "Idea"}],
    "first": [],
    "count": 1,
    "chain": 1,
    "best": 1
  },
  "wins": [],
  "extra": {},
  "sound": true,
  "cloud": false
}
```

### Save and restore sequence

1. The root component creates a fresh four-item game. On mount it reads `mc1` from IndexedDB. The `ready` gate prevents the initial empty game from immediately overwriting a stored save.
2. If the session marker `mc-exit` matches the stored run goal, a previously interrupted exit restores free play and the previous camera. `upgradeSave` then removes obsolete provider data, trims legacy cloud cards to name and emoji and repairs the known RegTest case.
3. The RegTest fix triggers on a specific saved pair. It repairs the relevant inventory, tiles, history, old recent entries, pins, target and extra-card keys. Avoid sweeping text replacements on unrelated user data.
4. `update(next)` updates the latest-state ref before scheduling React state. Progress changes schedule persistence immediately. Camera-only changes wait 240 ms. A later update can supersede a queued camera save. An exit marker is removed only after the current save commits.
5. Settings exports `merge-conflict.json`. Import checks the basic game structure, known challenge goal, string item names, tile membership, finite coordinates, history keys and legacy arrays. Confirmation replaces the current browser's progress. Pending crafts are cancelled, temporary misses and undo history are cleared, and the camera is centered.
6. Exported data moves local progress between devices. The per-title retry token is a separate IndexedDB entry. Export does not transfer that browser credential or change the database winner. Import validation is structural. A local file is not evidence of an independently verified win.

There is no account-based save sync, explicit multi-tab conflict resolution or version-by-version migration registry. A second tab can save a different snapshot. Reproduce save bugs with a single tab first. Keep the pre-change fixture, inspect its field names locally and avoid attaching player data to issue reports. If storage is unavailable, preserve the still-open game with Export save before closing it.

### Asynchronous craft lifecycle

`craft` clears the selection and old toast, resolves a known pair if possible, then checks for a pending job by canonical pair key. An active job contains both ingredient instances and an AbortController. The browser stores it before fetching so a fast reversed gesture cannot create a second job. The timeout can abort the network request.

After the fetch, the callback verifies that the map still contains that exact controller. A cancelled request can finish later, and a new job for the same key can already exist. Comparing only the key would allow the old response to overwrite the newer job. A valid completion removes its own entry and updates the visible jobs list.

`finishCraft` reads the latest game. For a delayed result, every ingredient with an ID must still exist and be outside the active selection and drag gesture for the board to change. Otherwise the discovery can still enter inventory and history. A direct result can clear search, reset the favorites filter, scroll to the top and clear a hint. A delayed completion aims to preserve the player's current context.

Immediate failures offer a deterministic next move if one exists. A provider error displays the pair and a retry hint. Settled misses and transport errors have different caching rules. A pending job is never restored from a save.

**Regression scenario.** Start Blame + Logic Gate, immediately try its reverse, then start Blame + Human. Make Electricity + Human while both requests are waiting. Set a hint and type a search. Resolve the second remote request before the first. Expect two cloud jobs in total, Idea immediately, both later discoveries, intact search and hint markers, and no duplicate recipes after reload. Use simulated responses to control the order of arrival.

## Mobile checks

### Interaction mechanics

- Pointer down captures the pointer ID. A movement under six CSS pixels is treated as a tap until the threshold is crossed. The first real move clears the selection. Empty-board motion pans. Tile motion draws a drag preview and uses `elementsFromPoint` to find an eligible target.
- Releasing on a card requests a craft. Releasing on open board space converts screen coordinates to world coordinates using the camera translation and zoom. A repositioned tile gets a new ID. Pointer cancellation clears drag state. Removing a tile from the board leaves the inventory intact.
- Two taps on the same inventory entry place two distinct tiles and clear the selection. Tap both board tiles to combine them. Tapping one board tile twice deselects it. Two different inventory entries can still merge directly.
- Manual zoom clamps to 0.25–2.0. Fit can go down to 0.05 to show a large spread. The hint and arrange calculations estimate card width between 185 and 360 world units. Check both the measured label and the placement calculation if labels appear correct but neighbors overlap.
- Inventory search is case-insensitive substring matching. Sort cycles through Recent, A–Z and Oldest. A Recent sort is still supported. The old main-screen recent-discoveries panel has been removed. Longer lists are exposed in increments of 80.
- Desktop shortcuts include `/` for search and Ctrl/Cmd+Z for board undo outside a dialog or input. Escape dismisses menus, hints, messages, details and selection. Right-clicking a card opens its details. Mobile actions have visible controls.

### Notification priority and layout

Ordinary messages use a 3.2-second timer and win messages use 4.2 seconds. A modal, outage or award suspends the ordinary timer. Each new confirmed win replaces the current banner immediately. A modal defers the five-second timeout. Selecting another ingredient or receiving a new result clears the previous banner. All wins remain available in World firsts. A share panel can be opened after the transient message disappears.

Look near the end of `app/style.css` as well as the original component rules. Later media queries refine the earlier ones. The primary phone breakpoint is 880 px. There are narrower overrides at 359 px and short-screen adjustments at 680 px height. A 560–880 px wide screen with height at most 520 px has a side-by-side landscape layout. Inventory and settings include safe-area adjustments.

| Scenario to check | Expected behavior | Evidence or gap |
|---|---|---|
| 375 × 780 touch simulation | Long labels stay on one line when room exists. | Verified sharing, award duration, service notice and retry. |
| 375 × 720 touch simulation | Pending requests leave the board and inventory usable. | Verified cancelled results stay discarded. |
| 390 × 844 mobile viewport | The board remains responsive. | See the startup and merge measurements below. |
| 1032 × 552 desktop viewport | The level-up message clears the bottom row. | The gameplay recording shows the three-merge Goat Farmer route. |
| Narrow phone around 320–359 px | The brand, actions and settings fit. Long names wrap only at a real width constraint. | Repeat manually after layout changes. |
| Short landscape, open keyboard, display zoom | Tools stay reachable. Search, keyboard and notices leave room to act. | Test on actual devices. |
| Dark mode, reduced motion and muted sound | Labels, selections and disabled states remain legible. No sound when muted. | Automated coverage is partial. Check OS-level settings and device audio separately. |
| Safari and Android device share menus | Copy works, native share is offered where available, portrait download remains available. | Browser emulation cannot establish each device's share targets. |

## API contracts

All public game endpoints are same-origin Next.js route handlers. The browser never receives the database connection string or Cerebras key. Examples below illustrate the wire format. The board may satisfy an example locally before it ever needs to call a route.

| Method and route | Response or behavior |
|---|---|
| `GET /api/first` | No-store configuration containing `site`, `enabled` and `cerebras`. Database presence drives `enabled`. Database plus a nonblank key drives `cerebras`. |
| `GET /api/first?claimed` | With a database, returns `{"claimed":["Open Source"]}` or other claimed titles. Use `?claimed=milestones` to limit results to the built-in list. A failed lookup returns HTTP 503. Without a database the code falls through to the configuration response. |
| `POST /api/first` | Accepts JSON containing a title, ancestry path and token. Returns a winner receipt, a losing result or an HTTP error. It can permanently award a trophy. |
| `GET /api/craft` | Returns an array of `{pair,name,emoji}` rows, sorted by pair, limited to 512 permanent successes. Unconfigured returns an empty list. A database failure returns an empty list with HTTP 503. |
| `POST /api/craft` | Accepts two titles. Can resolve locally, read the shared cache, call Cerebras, reserve quota and persist a result. Most operational errors are JSON with an `error` field and HTTP 200. Inspect the body as well as the status. |

### Craft payloads and response interpretation

The following request is the complete payload sent by the current browser. Both POST routes require application/json, reject cross-site browser requests and limit the request while reading it. Inputs must be nonblank strings of at most 42 JavaScript string units, without vertical bars, angle brackets, control characters or Unicode format controls. Use exact canonical titles. The server rejects generation overrides.

```json
{"a":"Electricity","b":"Human"}
```

| Returned shape | Meaning | Client action |
|---|---|---|
| `{"name":"Idea","emoji":"💡"}` | Example of a local route answer. The icon comes from the catalog. | Finish the merge. In normal play the packaged engine usually resolves this before POST. |
| `{"name":"Git Blame","emoji":"🔎","settled":true}` | Illustrative shared success. The stored emoji may differ. | Apply the discovery, store only the name and emoji for this pair. |
| `{"settled":true}` | No accepted suggestion after validation and recovery | Offer a hint and suppress the same request for 30 seconds. |
| `{"error":"Cloud unavailable"}` | Operational failure | Display the affected pair and let the player retry. |
| HTTP 400 with `{}` | Invalid inputs or a disallowed selection | Check the client payload and refresh outdated tabs. |
| HTTP 400, 403, 413 or 415 | Invalid JSON object, cross-site browser request, body above 450 string units or unsupported media type | Send a same-origin JSON object with the two titles. |

The craft route checks packaged answers even without a cloud connection. An unresolved pair on an unconfigured route returns a configuration error. Unknown titles outside the canonical catalog require corresponding entries in `mc_elements` before the server will generate a recipe. A locally imported card from another database can fail this check.

### Request timeline

```text
Free play gesture
  ├─ packaged match or saved card ──────────────────────► apply immediately
  ├─ file or unconfigured web app ──────────────────────────► offer a hint
  └─ cloud enabled
       ├─ loaded shared answer ─────────────────────────► apply and save
       ├─ same key already active ──────────────────────► existing job owns it
       ├─ recent miss or four active keys ──────────────► hint or busy message
       └─ POST /api/craft
            ├─ process hit or pending promise ──────────► reuse result
            └─ Neon acquisition
                 ├─ shared hit ─────────────────────────► return stored card
                 ├─ another worker owns key ────────────► wait briefly
                 ├─ invalid, cooling or out of budget ──► return error
                 └─ reservation granted
                      └─ Cerebras → validate → optional short retry
                           ├─ success → commit in Neon ► return stored card
                           └─ no result → release lease ► miss or error
Browser receives response → check job identity → show feedback on failure
                         → on success update inventory and eligible tiles
                         → persist progress and check world-first eligibility
```

The client tests duplicate in-flight keys before branching to online or local work. The diagram groups fast paths for readability. The order of approval, response handling and persistence matters more than the wall-clock order of independent jobs.

## Recipe validation

### Request settings

The server makes a nonstreaming POST to `https://api.cerebras.ai/v1/chat/completions`. The header contains the server-only bearer key. `app/api/craft/quality.mjs` creates the same generation settings on all attempts. The user message is a JSON-encoded two-element array sorted by title. No save, discovery history, award information or item description is sent to the generator.

| Field | Value |
|---|---|
| Reasoning effort | `none` |
| Temperature | 0.4 |
| Completion cap | 96 tokens, including JSON syntax |
| Response format | `json_object` |
| First attempt | Two ordered candidates, each with a short title and emoji |
| Recovery | One short witty developer consequence with a name and emoji |
| Selection | First candidate that passes the game checks |

The first prompt allows relevant memes, slang and wit while preferring specific results. It requests no explanation. The exact prompts are the constants `suggestions` and `compactRetry`. The following command prints the requests locally. It does not fetch anything. Use this when a provider error appears after a prompt change.

```bash
node --input-type=module <<'JS'
import { craftBody, craftRecovery } from "./app/api/craft/quality.mjs"
const a = "Zombie Process", b = "Rubber Duck"
console.log(JSON.parse(craftBody(a,b)))
console.log(JSON.parse(craftRecovery(a,b).body()))
JS
```

### How an answer is accepted

1. The transport reads the first choice and permits an absent finish reason or `stop`. An incomplete response such as `length` cannot become a stored partial answer. JSON must parse to an object.
2. The recovery wrapper accepts a `candidates` array or wraps a single result as an array. `selectCraft` considers at most two options. It drops extra fields, including any unsolicited description.
3. It normalizes whitespace, resolves known names and aliases and enforces a 32-unit result name cap. The slug uses NFKC, trimming, lowercasing and removal of spaces, underscores and hyphens. The alias map includes JS, TS, K8s, PostgreSQL, ReactJS and ML. Slug equality with either input disqualifies a result.
4. Known bad outputs, blocked terms and URLs are filtered. A canonical expansion or catalog card with trusted art can reuse that art even when the suggested emoji is wrong. New names pass a blend filter for clipped word splices, repeated clue words, placeholders, trivial abbreviations and certain generic suffixes.
5. A novel card needs a string emoji of at most 16 JavaScript string units starting with an extended pictograph and forming exactly one grapheme under `Intl.Segmenter`. Some compound emoji can pass despite containing multiple code points. Two separate emoji fail.
6. A usable second option avoids paying for another call. A semantically weak but structurally valid answer can still pass. The prompt requests 1–3 words, while the final validator primarily enforces length and content heuristics. Do not treat the prompt as a hard schema.

### Five-key pool and failure feedback

The server builds a stable list of up to five distinct, trimmed credentials. A per-process cursor moves between slots on each attempt. It skips cooling credentials. Auth errors, temporary upstream failures and network exceptions can fall through to another ready key. Invalid JSON or a rejected card gets at most one changed prompt. The loop allows at most the number of keys plus one attempt, still bounded by the shared generation deadline. Every actual attempt needs its own database reservation. Requests for the same pair are never fanned out to several keys in parallel.

The pool shares HTTP 429 backoff because [Cerebras enforces organization limits](https://inference-docs.cerebras.ai/support/rate-limits). Five keys from one organization share that allowance. Do not count key rotation as five times the rate limit. An invalid request that would fail with every key returns a sanitized error. The pool stores no plaintext keys in response bodies, timers sent to the client or database rows.

When a provider or service error reaches the browser, including quota exhaustion or throttling, an accessible nonblocking alert offers a coffee link and explains that the game is maintained by a solo student. The alert identifies the pair that needs another attempt. It dismisses after nine seconds, the close button or a new action. It yields to an award or open dialog. A recovered request delivers its result without an outage message. A normal declined suggestion, invalid ingredient or pending lease is handled separately.

### Retry and timeout behavior

| Event | What the generator does |
|---|---|
| Invalid output on a successful request | Try the shorter prompt once if at least 500 ms of the shared budget remains. |
| HTTP 400 with `json_validate_failed` | Treat as output failure and allow the same one retry. Other HTTP 400 responses are returned as errors. |
| Timeout | One recovery attempt if eligible. Exhaustion can trigger the temporary cooldown. |
| Valid JSON with no acceptable candidate twice | Return an empty candidate list, release the lease and signal a settled miss. |
| Broken JSON twice | Return an unreadable-recipe error. This can be retried later. |
| HTTP 429 | Pause this process for the Retry-After value in seconds or a future HTTP date, defaulting to 60 seconds. |
| HTTP 401 or 403 | Cool that key for 300 seconds and try another ready key within budget. Check the server key and access. |
| HTTP 408, 498, 499, 5xx or transport exception | Generally cool that key for ten seconds and try a ready alternative. Look for network or service issues. |

The five-second budget starts inside the generator. Database acquisition, waiting for a lease, persistence and browser transit sit outside it. The browser’s 8.5-second abort does not roll back an already accepted server job. Check for a subsequently stored success before assuming a timed-out attempt did nothing.

## Database operations

### Table ownership

| Table | Key and contents | Preservation rule |
|---|---|---|
| `mc_elements` | `slug` primary key, display name, emoji, legacy required description | The original accepted representation wins a slug collision. New inserts set description to an empty string. |
| `mc_recipes` | Exact unordered `pair` primary key, nullable element reference `result`, UUID `owner` and `expires` | Null result can be a live lease. A permanent successful recipe uses infinite expiry. |
| `mc_quota` | Bucket primary key, used count and creation time | Daily and per-minute counters share a table. Resetting this table changes real budgets. |
| `mc_milestones` | Element primary key and category | `catalog.mjs` upserts the curated categories. Verified online claims register new titles as `Online discovery`. Removing a name from the source does not automatically purge an old row. |
| `mc_world_firsts` | One row per winning title with claim hash, winning pair and timestamp | A public game race is scoped to its database. Keep these rows intact across builds. |

`setup-db.mjs` reads `schema.sql` and seeds milestones in a transaction. It uses create-if-absent statements and category upserts. It is a bootstrap tool. It does not perform arbitrary schema migrations, replay progress or restore an older database. Local browser saves never live in these tables.

### What happens during a cache miss

`makeCache` maintains two process maps. One stores confirmed answers or brief settled misses. The second shares a promise for the same unordered key. The cache evicts the oldest inserted key at capacity. The pending entry is removed in `finally` even on failure. A process restart clears both, leaving persistent successes in Neon.

The `acquire` SQL in `app/api/craft/cache.mjs` combines four operations. The rate bucket hashes the selected address string plus the current minute. The route checks `x-vercel-forwarded-for`, then `x-real-ip`, then the literal `local`. Behind a new host, confirm how the platform sets those headers. Local requests without either header share the same bucket. In-memory hits bypass acquisition entirely. A database hit can count toward the minute rate without consuming a daily generation attempt.

Unknown ingredients must match stored display names. A worker that can generate tries to claim the pair. It may reclaim an expired unfinished row or an old negative row with expiry over a minute away. A live short lease and an existing successful row are protected. Only the worker that acquires the lease reserves the first daily request. If the reservation is denied, the worker releases the unfinished lease without calling Cerebras. A retry reserves its own unit.

A competing process polls approximately every 240 ms within its wait budget. The winning process uses the single `commitRecipe` SQL statement. It locks the still-owned pair, upserts the element while preserving an existing canonical representation, updates the recipe to permanent expiry and returns its stored name and emoji. An owner mismatch returns a retry message. Successful storage invalidates that process's snapshot. A late worker cannot replace another worker’s claim by simply returning last.

The budget is a positive daily attempt limit. A configured zero falls through to 500 in the current parsing expression. Use an unconfigured key in a separate environment to disable generation. The date bucket changes at UTC midnight, which is 05:30 in India. Server cooldowns live in process memory, while the database counters span instances.

### Read-only diagnosis

Use an authorized SQL console connected to the intended database. These examples inspect aggregate state and a known example without exposing addresses, tokens, hashes or player saves. Verify the database selection before interpreting the results.

```sql
SELECT
  count(*) FILTER (WHERE result IS NOT NULL AND expires = 'infinity') AS permanent,
  count(*) FILTER (WHERE result IS NULL AND expires <= now()) AS expired_unfinished,
  count(*) FILTER (WHERE result IS NULL AND expires > now()
    AND expires <= now() + interval '1 minute') AS short_leases,
  count(*) FILTER (WHERE result IS NULL AND expires > now() + interval '1 minute')
    AS long_unfinished
FROM mc_recipes;

SELECT r.pair, e.name, e.emoji, r.expires
FROM mc_recipes r
LEFT JOIN mc_elements e ON e.slug = r.result
WHERE r.pair = 'Rubber Duck|Zombie Process';

SELECT used FROM mc_quota
WHERE bucket = to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD');

SELECT count(*) AS registered FROM mc_milestones;
SELECT count(*) AS claimed FROM mc_world_firsts;
```

An empty daily query can mean there has been no reservation today. An empty pair lookup can mean the player used a local or saved result. A short null-result row can be active work. Diagnose ownership, expiry and client state before proposing any repair. No scheduled cleanup of accumulated minute buckets is defined in the shipped source.

## World firsts and sharing

### Claim example and validation

For Open Source, an example ancestry in order is `Human|Logic` → Brain, `Brain|Human` → Developer, `Human|Human` → Team, `Developer|Team` → Git, `Brain|Git` → Open Source. This is a deterministic example for offline or intercepted testing. Playing it against the connected database can win a real first.

`proof(history,pair)` records the first recipe that produced each result. It walks backward from the requested ingredients to retain only required ancestors, then reverses them into replay order. The client creates 32 random bytes as 64 lowercase hex characters and keeps them in IndexedDB per title. It sends the name, path and token with a 12-second client timeout. A pending set suppresses parallel submissions of the same name.

The server requires a title, a valid token, 1–512 recipe keys, a maximum 85-unit key and canonical pair ordering. It replays from the four starters using packaged rules followed by permanent stored recipes (`expires = 'infinity'`). Each step must use already available ingredients, add a new result and reach the claimed name only on the last step. A historic path can fail replay if a required shared recipe is missing or has changed.

The final pair must unlock a curated milestone or have a permanent online recipe for exactly this title. A shared ancestor cannot qualify an ordinary deterministic final pair. Fresh responses, shared snapshot hits and merges from a saved online recipe all use this check. The server registers newly verified titles and writes the claim in the same SQL statement. A title that also appears in the curated catalog keeps its original category.

The first verified claim to reach the database wins, even if several browsers share the same pending generation. Every player receives the recipe. Only the winner sees a notice or share action. The trophy list can display “Already claimed” for the others. A failed claim can be retried by repeating the merge.

The server hashes the token with SHA-256. The primary key permits one winner per name. A repeated submission with the same hash can retrieve its original timestamp. A different token cannot replace it. The client records processed titles after a valid response. There is no automated backfill of prior offline wins.

| Award POST result | Interpretation |
|---|---|
| HTTP 200, `winner:true` with name and UTC earned time | A new or recovered receipt for this token |
| HTTP 200, `winner:false` | Another token owns the award |
| HTTP 400 | Malformed JSON or rejected ancestry |
| HTTP 403 | Cross-site browser request |
| HTTP 413 | Raw request length over 50,000 string units |
| HTTP 415 | Missing or incompatible JSON content type |
| HTTP 503 | Database unavailable, disabled or unsuccessful confirmation |

This is an anonymous casual competition. A valid replay establishes a possible path. It does not prove a human played every move. Preserve winners and isolate test databases. Avoid treating local exports, screenshots or share drafts as proof of identity.

### Why sharing can work without a link

`publicSite` in `app/public-site.mjs` trims the configured address, supplies HTTPS if no scheme is supplied and rejects non-HTTPS URLs, credentials, search parameters, fragments, localhost-style domains and common local/private IPv4 ranges. A dotted host is required. A syntactically accepted URL still needs a reachable deployed game. Verify the exact URL on another connection.

`ShareAward` previews the same 2160 × 2160 PNG used for sharing. Story card renders a separate 2160 × 3840 portrait on demand. Both use the shared alien logo, pixel trophy and Space Grotesk with adaptive title wrapping. When the device supports sharing files and text together, all share destinations open the system picker with both. The player picks the app there. Otherwise, X and email open a text draft and download the PNG for manual attachment. Instagram downloads the PNG. Copy text and Story card also work independently. Cancelling the picker is silent.

If the player says the URL is set but sharing fails, first inspect the `site` field of the local configuration response. Then check that the award belongs to the current save, the browser is on the intended deployment, the server was restarted after the change and a user gesture triggered sharing. Test Copy and Download independently before diagnosing operating-system share support.

## Save compatibility and verification

A title in a save can survive independently of the recipe that created it. The card catalog in `app/extra-cards.mjs` keeps older titles drawable and reusable as ingredients. A fresh browser cannot reconstruct a recipe from artwork alone. Free play can still recognize previously saved results through `data.extra`.

When the server verifies a world first, the replay must derive each title from a built-in rule or an active shared recipe. If a historic step has no corresponding recipe, the claim fails. A saved win remains viewable in that browser. No code in this deployment clears the database or replaces the user’s collection.

For quality review, sample unseen pairs separately from known pairs. Record how often a result makes sense for both ingredients, whether it is useful as another input and how often the service returns no suggestion. Separate generation failures from time spent waiting on the database or network.

## Measured performance and diagnostics

| Workload | Observed result | Scope |
|---|---|---|
| Offline startup to first tile | Median 528.4 → 196.1 ms | Earlier optimization trial, seven loads per build |
| Built-in second click to DOM change | Median 3.3 → 1.9 ms, p95 11.1 → 8.1 ms | Earlier trial, 84 Electricity + Human merges |
| Direct Cerebras response | Warm median 589.6 ms, provider-reported median 44.0 ms | Earlier direct trial, 10 warm pairs after one cold pair. Excludes Neon, the app route and UI. |

The browser tests used Chromium on a laptop with a mobile viewport. DOM timings exclude physical touch latency and display refresh. The cloud trial suggests that much of the elapsed time was outside reported provider computation. It cannot isolate DNS, transit, queueing or other overhead. A fresh remote answer in 10 ms has not been demonstrated.

The following table preserves a previous direct Cerebras trial before the new shorter prompt. The two-candidate prompt returned usable results on all 11 pairs in one attempt each. The earlier one-candidate prompt needed six retries across those pairs. Ten examples had reference labels. Four answers matched the reference labels. This small prompt-development sample cannot establish overall quality.

| Pair | Cerebras | Total ms | Server ms | Attempts |
|---|---|---:|---:|---:|
| Zombie Process + Rubber Duck | Debugging | 1007.2 | 47.4 | 1 |
| Sleep + Alarm | Sleep Timer | 647.3 | 63.7 | 1 |
| Meeting + Snooze | Alarm | 504.9 | 45.7 | 1 |
| Prompt + Photo | Vision API | 813.3 | 125.4 | 1 |
| Chatbot + Lie | Hallucination | 472.9 | 40.2 | 1 |
| API + Spam | Rate Limit | 455.3 | 41.3 | 1 |
| Code + Blame | Git Blame | 610.4 | 72.7 | 1 |
| Deploy + Weekend | Hotfix | 533.5 | 38.7 | 1 |
| Terminal + Linux | Bash | 568.8 | 140.4 | 1 |
| Phone + Offline | Airplane Mode | 656.6 | 38.3 | 1 |
| Travel + App | Itinerary | 801.0 | 42.3 | 1 |

**Historical outcomes.** The earlier shared database contained Duck Debugging for Zombie Process + Rubber Duck and Git Blame for App + Blame. The launch reset removed those shared entries. New players may see a different result on first generation. Regression + Test remains a packaged Regression Testing rule.

### Release measurements

| Check | Result | Interpretation |
|---|---|---|
| Offline startup | 114.3 ms median over seven loads | First board tile in laptop Chromium at 390 × 844 |
| Electricity + Human | 1.75 ms median and 8.2 ms p95 over 84 merges | Scripted second click to board mutation |
| Standalone HTML | 1,706,154 bytes | Includes the favicon, styles, fonts and game index |
| Logic + Runtime Error in a fresh connected browser | Segfault in 1,976 ms, reverse POST 5.4 ms | One real web request, verified in inventory and database snapshot |
| Blame + Human | Human Error in 1,809 ms, reverse POST 8 ms | One real request from a local Node client |
| Chatbot + Lie | Hallucination in 861 ms, reverse POST 5 ms | One real request from a local Node client |

The online samples predate the database reset. Each of the three remote pairs represents one observation. The configured web path uses a shorter primary prompt that permits a relevant meme, slang or wit. Both attempts still use Cerebras, the same JSON shape rules and the 96-token cap. No controlled test isolated the effect of the wording change.

A fresh POST can include a `Server-Timing` response header. The `lookup` field covers route setup and lease acquisition, `generation` spans the provider wrapper including validation and any extra quota reservation, and `commit` covers persistence. A reused process result or an already running promise gets `reuse`. Reuse can include waiting for another request. The values exclude browser rendering and are not a unique breakdown of internet round trips.

| Pair | Lookup | Generation | Commit |
|---|---:|---:|---:|
| Blame + Human | 625.3 ms | 934.3 ms | 164.0 ms |
| Chatbot + Lie | 195.2 ms | 536.6 ms | 123.2 ms |

In both examples the generation stage was largest. The combined database stages also exceed the 10 ms goal on their own. For further work, start by deploying the app close to the database and measuring cold versus warm requests. Keep the atomic success-before-response contract. Never represent a cached reversal as the latency of a new generation.

## Verification and safe tests

### Release evidence

The production and standalone builds passed the 42 challenge routes on 15 December 2026. The browser checks covered 54 viewport sizes in Chromium, Firefox and WebKit, a 19-step discovery, save persistence, reversed pairs, concurrent requests, an outage with successful retry, sound controls, the five-second award notice and share artwork. A disposable PostgreSQL instance verified race behavior for all 180 milestones with four competing tokens each. Provider calls and award submissions were intercepted in browser checks. Two profiles exercised a generated result, trophy-list status, persistence and story artwork against a disposable database. Chained recipes, expired entries, a second pair returning the same title and concurrent claims were also checked.

A previous live browser session confirmed an uncached request, reversed cache reuse and persistence through the shared snapshot before the launch reset. The current pass made no new production discoveries.

### Manual verification from a public checkout

1. Run `npm ci`, `npm run offline` and `npm run build`. Start the site with `npm start -- -H 127.0.0.1 -p 3091`.
2. Open the standalone file without networking. Merge Time with itself, then double Deadline and double Burnout. The result is Goat Farmer. Verify level-up text clears the tile.
3. In a fresh browser, run the [six-move route](docs/images/six-merges.png). Reload to check progress. Export a save, then import it in a separate browser profile.
4. Verify the configuration and read-only routes described in the [deployment guide](DEPLOYMENT.md). Use an isolated preview database for the remaining checks.
5. Create Runtime Error using the worked example. Merge it with Logic and repeat the pair in reverse. Only the initial unseen pair should need generation. Confirm a second browser receives the same accepted name and emoji.
6. Simulate a failed craft request. Verify the service notice identifies the pair and that the ingredients remain usable. Dismiss the message, retry and confirm only the successful answer is added.
7. Reproduce an eligible world first in two profiles. Confirm one winner, reopen the award after five seconds and check the public URL in copied text and downloaded artwork.
8. Verify the same controls on touch, using a narrow phone and landscape orientation. Check both themes, open a long discovery path and scroll to the final step while keeping Copy path available.

## Troubleshooting

| Symptom | Check first | What to do next |
|---|---|---|
| A combination seems to do nothing | Check challenge state, an active duplicate, the previous result and the inventory. | Look for a selection, pending indicator, feedback or a newly unlocked card. A late answer may deliberately leave the board unchanged. |
| No craft request appears in developer tools | Inspect `combine`, saved `extra`, the shared snapshot, previous misses and the current origin. | Confirm `GET /api/first` reports Cerebras configured. A fast hit requires no POST. |
| Every unfamiliar pair shows a hint | Check the server environment, whether the page was opened directly from disk and whether the API request is failing. | Confirm key and database configuration in the same running process. Reload after restarting. Settings intentionally has no provider control. |
| An imported item cannot be used online | Its title may be absent from both the current catalog and `mc_elements`. | Verify the originating database and catalog version. Preserve the save. A reset does not recreate those server entries from a personal file. |
| Same error repeats immediately | Determine whether the response names a rate limit, a quota, a cooldown or an invalid ingredient. | Respect the cooldown. Verify the project limit in the provider console. Adding organization keys cannot clear a shared throttle. |
| A valid-looking completion was rejected | Check `finish_reason`, the content envelope, aliases, name length, blends and emoji grapheme count. | Try the sanitized suggestion in `selectCraft` from `app/api/craft/quality.mjs`. Keep raw provider errors and headers private. |
| The outage alert appears | Check which pair it names and inspect the craft response. | Built-in play continues. Retry the affected pair after service recovery. |
| Board movement jumps when a result arrives | Check the ingredient IDs, selection and gesture refs at completion time. | Reproduce with reversed delayed jobs. Preserve current search and hint state. |
| Progress disappeared | Compare protocol, host, port, browser profile and file path. | Return to the original origin, export, then import on the destination. Avoid deleting IndexedDB. |
| An award fails to verify | Inspect mode, target eligibility, prior processing, replay ancestry and the current database. | Confirm each step creates a new result. A changed recipe or cleared database can invalidate an old proof. |
| A shared draft lacks the website | Check the `site` configuration field, fallback origin and which build is running. | Correct `SITE_URL`, restart, and regenerate the offline build. Test the target address independently. |
| A public URL returns 404 | Check the domain mapping and the deployment target. | A Git push and an environment variable alone do not provision a running site. Deploy a server-capable Next.js build and verify both API routes. |
| Discovery text or Copy path is clipped | Check the dialog's inner scroll box, footer flex shrinking, safe areas and browser zoom. | Replay the long-path fixture. Check 320 px portrait, short landscape and a desktop window with a visible scrollbar. |

## Release checklist

### Before pushing

- Review `git status --short` and the staged file list. Keep public docs free of local home paths and credentials. Exclude environment files except the blank template, browser profiles, database exports, build directories and dependency directories.
- Regenerate the offline HTML and the production build from the same code. Keep the third-party notices with the standalone bundle. Check that the only configured public address included in the HTML is intentional.
- Run unit, browser and offline tests before pushing. Preserve a known-good commit when changing recipe identity or storage behavior. Use a normal non-forced push.

### Deployment and rollback

1. Use a Node.js Next.js deployment with server routes and environment storage. Set the public app address and private credentials at the host. Keep preview and production databases separate. Provision the schema once for a fresh database.
2. Check `/`, `/api/first`, `/api/first?claimed` and `/api/craft` with GET. The last three responses have distinct meanings. Test a new generated recipe and a milestone only on an isolated preview database unless those writes are expressly intended.
3. Test a real device with a fresh profile. Check drag and taps, switching orientations, a long discovery chain, the outage message, sharing and reopening after a background pause. On an existing save, verify the old provider flag has no effect.
4. Watch the timing headers and error rates separately. Review database region, host region, provider network path, quota retention and rate-limit headers. Compare a cold worker, a warm worker, a database hit and a browser hit using the same measurement boundaries.
5. To roll back code, redeploy a known-good source revision with its compiled index. Restore the previous offline file separately. Restarting removes process caches but keeps PostgreSQL data. Rolling back code cannot restore deleted rows. Plan data migrations and backups separately.

### Reset history and next priorities

The requested launch reset cleared all generated recipes, generated elements and world-first claims in one transaction. The milestone catalog and quota records were retained. A fresh process returned empty lists for shared recipes and claimed titles. Existing browser saves remain local. Old tabs may retain a snapshot and an existing save may retain awards, checked flags or previously generated cards. Use a fresh profile to verify a fresh server race. Never reset production as a routine release step. The reset is not part of startup, deployment or any test command.

Highest-priority follow-up work is to verify the public host, test real phones, collect blind ratings for unfamiliar pairs and measure more fresh generations from the intended hosting region. The stage timings separate database work and generation time. Keep the fast path for existing answers and the atomic commit rule when exploring further latency reductions.
