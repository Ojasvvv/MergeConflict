# [![Merge Conflict — A crafting game for developers. 5,273 items, 4,044,425 built-in pairs, 42 challenges and 180 base trophies.](docs/images/merge-conflict.png)](https://mergeconflict.ojasv.tech/)

<p align="center">
  <a href="https://mergeconflict.ojasv.tech/"><strong>Play online ↗</strong></a> &nbsp; · &nbsp;
  <a href="#quickstart">Quickstart</a> &nbsp; · &nbsp;
  <a href="#architecture">Architecture</a> &nbsp; · &nbsp;
  <a href="#world-firsts">World firsts</a> &nbsp; · &nbsp;
  <a href="DEPLOYMENT.md">Deploy</a>
</p>

Start with **Electricity, Logic, Human and Time**. Drag two cards together or tap two different ingredients in your inventory. Tap **Human** twice in the inventory to place two copies. Tap those two cards on the board to make **Team**.

[![Gameplay recording showing Time plus Time becoming Deadline, two Deadlines becoming Burnout, and two Burnouts becoming Goat Farmer.](docs/images/three-merges.gif)](https://mergeconflict.ojasv.tech/)

**Merge Conflict** runs its recipe engine in the browser. A compiled index and a set of product rules cover more than four million pairs. Online free play asks Cerebras about unfamiliar pairs, saves accepted recipes in PostgreSQL and awards a world first to the first player with a verified discovery path.

<details>
<summary><strong>Can you make Merge Conflict in six moves?</strong> Reveal the recipe</summary>

![Human and Logic make Brain. Brain and Human make Developer. Two Humans make Team. Developer and Team make Git. Two Gits make Branch. Two Branches make Merge Conflict.](docs/images/six-merges.png)

</details>

## Quickstart

Use **Node.js 24** and npm. The built-in game, personal saves and all 42 challenges work without credentials.

```bash
git clone https://github.com/Ojasvvv/MergeConflict.git
cd MergeConflict
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the engine, combine **Human + Logic** in either order. Both should unlock **Brain**. Reload the page to check persistence.

| Mode | What to run | What it adds |
| --- | --- | --- |
| Standalone | Open [Merge Conflict.html](Merge%20Conflict.html) in a browser | One self-contained file with fonts, artwork, recipes and challenges |
| Web | `npm run dev` | Next.js app with local progress and same-origin routes |
| Web + Neon | Set `DATABASE_URL` and [initialize a fresh database](DEPLOYMENT.md#first-run-on-a-new-database) | Verified world firsts across browsers |
| Web + Neon + Cerebras | Add `CEREBRAS_API_KEY` and restart | Shared recipes, new online discoveries and their trophies |

Set `SITE_URL` to your public HTTPS address for share links. Keep private values in `.env.local` or your host’s server environment. [Environment reference](DEPLOYMENT.md#environment-variables) · [Example file](.env.example)

## Architecture

The browser owns the board, inventory, undo stack and save. Two Next.js Route Handlers coordinate the data players share. The game sends ingredient names for a recipe and a separate ancestry proof for a trophy. The player’s full save stays in the browser.

![The React board resolves recipes locally and saves to IndexedDB. Unresolved pairs travel through the craft route to Cerebras and Neon. The first route verifies discovery history and records a unique winner in Neon.](docs/images/architecture.png)

| Layer | Implementation | Entry points |
| --- | --- | --- |
| Interaction | React 19, Pointer Events, Web Audio, CSS, SVG sprites | [Board](app/page.jsx) · [Panels](app/panels.jsx) · [Sprites](app/pixels.jsx) |
| Recipe engine | ES modules, unsigned 16-bit tables, numeric keys, lazy paths | [Compiler](build-index.mjs) · [Runtime](app/engine.mjs) · [Product rules](app/products.mjs) |
| Progress | IndexedDB via `idb-keyval`, version-compatible JSON import | [Save upgrades](app/upgrade-save.mjs) · [Compatibility cards](app/extra-cards.mjs) |
| Generation | Next.js 16 App Router, Node.js, Cerebras, Fetch | [Handler](app/api/craft/route.js) · [Transport](app/api/craft/cerebras.mjs) · [Validation](app/api/craft/quality.mjs) |
| Shared state | Neon PostgreSQL, expiring leases, quota counters, unique claims | [SQL schema](schema.sql) · [Cache and leases](app/api/craft/cache.mjs) · [Claim verifier](app/api/first/claim.mjs) |
| Distribution | webpack for the site, esbuild for the standalone game, Canvas for story cards | [Build scripts](package.json) · [Offline bundle](offline.mjs) · [Sharing](app/achievement.jsx) |

### How a pair becomes an integer

The [compiler](build-index.mjs) assigns each title an ID, packs **53,947 explicit recipes** into little-endian triples and builds the paths used for hints. At startup, the [runtime](app/engine.mjs) decodes the triples into a map. Sorting two IDs before computing the key makes reversed pairs identical.

![Human has ID 2 and Logic has ID 1. The key is 1 times 5,273 plus 2, which equals 5,275. The map returns ID 12, Brain.](docs/images/lookup.png)

```js
const pairId = (i, j, size) => Math.min(i, j) * size + Math.max(i, j)
pairId(2, 1, 5273)  // 5275
pairId(1, 2, 5273)  // 5275
```

The numeric key lasts for one build. Saves and database rows use the stable string `Human|Logic`. On a map miss, the engine checks **138 product families** with **34 roles** each. Those rules account for most of the 4,044,425 successful unordered pairs found in the [catalog audit](HANDOFF.md#code-map).

### When the local engine misses

1. **Check the save and snapshot.** Free play consults saved recipes and up to 512 shared results fetched at startup. Challenges stop after the built-in rules so every target stays reproducible offline.
2. **Share work.** The board allows four distinct pending pairs. Inside one server process, identical requests share a promise. Across processes, PostgreSQL grants one worker a 12-second lease on the pair.
3. **Generate and validate.** The lease holder reserves quota, then asks Cerebras for two candidates. The validator normalizes aliases and checks ingredient repetition, word splices and emoji. A short recovery attempt can run within the five-second generation budget.
4. **Commit before replying.** A single SQL statement checks ownership, preserves the canonical card for an existing slug and publishes the recipe. Late replies respect tiles the player moved while waiting.

| Cache | Scope | Lifetime |
| --- | --- | --- |
| Successful personal recipes | Browser save, keyed by pair | Until the player replaces or clears the save |
| Shared snapshot | Up to 512 completed pairs | 60 seconds in the HTTP and server caches |
| Resolved pairs | Up to 2,048 entries per worker | One hour for hits, 30 seconds for settled misses |
| Accepted online recipes | PostgreSQL, shared across deployments | Permanent for that database |

Provider errors remain retryable. The [transport](app/api/craft/cerebras.mjs) rotates configured keys and respects shared throttling. Every outbound attempt counts against the daily budget, including retries. The default is 500 attempts per UTC day.

## World firsts

**Every accepted Cerebras discovery can earn a world first.** The 180 built-in milestones also remain eligible in free play and challenges. Two recipes that unlock the same title compete for one trophy.

<p align="center">
  <img src="docs/images/world-first.png" width="31%" alt="A world-first notice for Crash Report on the mobile board">
  <img src="docs/images/trophies.png" width="31%" alt="The World firsts list shows Crash Report as an online discovery with a share action">
  <img src="docs/images/share.png" width="31%" alt="A preview of the square Crash Report card with a gold pixel trophy and a caption">
</p>

*An example game with a simulated Cerebras answer and a local database. [Square post (2160 × 2160)](docs/images/feed.png) · [Story (2160 × 3840)](docs/images/portrait.png)*

The winner sees a notice as soon as the server confirms the claim and can reopen the award in **Discoveries → World firsts**. Everyone else keeps the discovery and can use it in their next merge. “Already claimed” appears only in the trophy list.

**Story card** saves a portrait PNG. **Share** sends the square PNG and caption to the device share sheet. Choose X, Gmail, Instagram or another app there. On browsers without file sharing, attach the downloaded PNG to the draft manually.

### How the server picks a winner

| Step | Invariant |
| --- | --- |
| Build the proof | [`proof()`](app/milestones.mjs) walks backward from the final pair and retains only the ingredients’ ancestry. |
| Replay the path | [`claim()`](app/api/first/claim.mjs) starts with four cards and checks every step. An online title outside the curated list must come from a permanent shared recipe on the final step. |
| Decide the race | PostgreSQL registers the online title and inserts the winning claim in one statement. The primary key on `mc_world_firsts.element` allows one winner per title per database. |
| Recover a receipt | A browser keeps a random token per title. The server stores its SHA-256 digest. Replaying a winning claim with the same token returns the original timestamp. |

The **first valid claim recorded by PostgreSQL** wins. Recipe generation and trophy verification use separate requests. If verification is interrupted, repeat the merge to retry from the saved result.

## Performance

The standalone build reached the first tile in **114.3 ms** at the median over seven loads. Across 84 scripted Electricity + Human merges, the median was **1.75 ms** and p95 was **8.2 ms**. These measurements cover the second click through board mutation in desktop Chromium at 390 × 844. They exclude display refresh and physical touch latency.

![Two previously measured uncached requests. Blame plus Human took 625.3 ms in lookup, 934.3 ms in generation and 164 ms in commit. Chatbot plus Lie took 195.2, 536.6 and 123.2 ms respectively.](docs/images/timings.png)

The chart shows two individual online requests. For both pairs, generation took longer than lookup and commit combined. Inspect the `Server-Timing` header on `POST /api/craft` to separate these stages. A `reuse` entry can include time spent waiting for an existing promise. [Measurement notes](HANDOFF.md#measured-performance-and-diagnostics)

## HTTP API

| Request | Response or effect |
| --- | --- |
| `GET /api/first` | Public URL and configuration flags. Safe for a read-only configuration check. |
| `GET /api/craft` | Snapshot of completed recipes as an array of `{pair, name, emoji}` objects. |
| `POST /api/craft` | Accepts `{a, b}`. Resolves a pair, potentially spending quota and persisting a recipe. |
| `GET /api/first?claimed=milestones` | Claimed titles within the 180 built-in milestones. Omit `=milestones` for all claimed titles. |
| `POST /api/first` | Accepts `{name, path, token}`. Returns a winner receipt, `{winner: false}` or an error. Can permanently award a trophy. |

<details>
<summary><strong>Try a built-in pair without using provider quota</strong></summary>

```bash
curl -sS http://localhost:3000/api/craft \
  -H 'Content-Type: application/json' \
  -d '{"a":"Electricity","b":"Human"}'
```

```json
{"name":"Idea","emoji":"💡"}
```

For an unfamiliar pair, inspect both the HTTP status and JSON body. A settled miss returns `{"settled":true}` without a name. Operational failures can return HTTP 200 with an `error` field. [Payloads and response handling](HANDOFF.md#craft-payloads-and-response-interpretation)

</details>

## Playing across devices

<p align="center">
  <img src="docs/images/phone-play.png" width="31%" alt="Midnight theme showing Touch Grass in the mobile inventory">
  <img src="docs/images/challenges.png" width="31%" alt="Challenge selector with targets and move budgets">
  <img src="docs/images/discovery.png" width="31%" alt="A scrollable discovery path showing the steps that led to Tech Debt">
</p>

Challenges have a separate board, inventory and move budget. Finish or leave a run to restore free play. Open any discovery to copy its actual recipe chain.

The GitHub icon opens this repository. Toggle sound in **Settings → Sound effects**.

**Settings → Export save** moves progress between devices or between the website and the standalone file. The anonymous trophy retry tokens stay in the original browser. A save can display awards but cannot transfer ownership of a server claim.

<details>
<summary><strong>Desktop layouts and keyboard controls</strong></summary>

<p align="center">
  <img src="docs/images/board.png" width="49%" alt="Light board with the four starter cards">
  <img src="docs/images/midnight.png" width="49%" alt="Midnight board with the same four starter cards">
</p>

| Action | Control |
| --- | --- |
| Search and select | Press `/`, type a name and press Enter |
| Inspect an item | Right-click a card or open Discoveries |
| Undo a board change | Ctrl+Z or Cmd+Z. Discoveries stay unlocked. |
| Pan and zoom | Drag empty space and use the zoom controls |
| Close a panel | Escape |

</details>

## Build and release

| Command | Output |
| --- | --- |
| `npm run build` | Regenerate the recipe index and build the production Next.js app |
| `npm start` | Serve the production build |
| `npm run offline` | Regenerate the index and bundle the single-file HTML release |
| `npm run db:setup` | Create the five tables and seed 180 milestones on a fresh database |

**Release checks** covered all 53,947 explicit recipes, 42 challenges in both builds, 54 viewport sizes in Chromium, Firefox and WebKit and four competing claims per built-in milestone. Two isolated browser profiles also verified the online discovery flow, trophy persistence and story export. The browser checks used intercepted services and a disposable database.

[Deployment guide](DEPLOYMENT.md) · [Engineering handoff](HANDOFF.md) · [Third-party notices](licenses/) · [Report an issue](https://github.com/Ojasvvv/MergeConflict/issues/new)

Built by [Ojasv Kushwah](https://github.com/Ojasvvv) · [Buy me a coffee](https://www.buymeacoffee.com/ojasvv)
