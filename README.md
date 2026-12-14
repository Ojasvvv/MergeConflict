# Merge Conflict

**Start with Electricity, Logic, Human and Time. See how long it takes to invent technical debt.**

Merge Conflict is a browser game about the strange things that happen when developers put two ideas together. Drag one card onto another, or tap twice. Every discovery gives you another ingredient. Some combinations lead to programming languages. Others lead to a ruined weekend.

[Download the offline game](https://github.com/Ojasvvv/MergeConflict/raw/refs/heads/main/Merge%20Conflict.html) · [Run locally](#run-locally) · [Developer handoff](HANDOFF.md) · [Training report](training/MODEL.md)

![Merge Conflict in dark mode, with four pixel-art starters on the board, a hint button and the collection at right](docs/images/midnight.png)

## Your first five minutes

Try **Logic + Time**. Combine the result with **Logic** again. You’ve written your first line of Code. Now add Electricity and see what happens when you run it.

- **Free play** keeps every discovery. Try an item with itself. Pick up a card and look for gold sparks on ingredients that can unlock something new.
- **Challenges** give you a fresh board, a target and a move budget. Only successful merges cost moves. End the run whenever you want to return to your own board.
- **Collections** let you choose a missing item and work toward it. Get a hint places the next two ingredients on the board.
- **World firsts** are a race for 180 special discoveries. The first verified player to reach an eligible item earns its trophy. Open Discoveries → World firsts to see the standings or share a win.
- **Discovery paths** remember how you got there. Open a card to copy the entire chain, including a link to the game when a public address is configured.

<p align="center">
  <img src="docs/images/discovery.png" width="30%" alt="A long numbered path to Tech Debt with a pinned Copy path button">
  <img src="docs/images/challenges.png" width="30%" alt="Challenge picker with goals and move limits">
  <img src="docs/images/preferences.png" width="30%" alt="Dark mode settings and game progress controls">
</p>

### Controls

| Action | Touch or mouse | Keyboard |
|---|---|---|
| Combine | Tap two inventory items or drag one tile onto another | Focus an ingredient and activate it twice or choose a partner |
| Find an item | Search Elements | `/` focuses search, Enter selects the first match |
| Reposition | Drag empty space to pan, drag a tile to move it | Tab through the board tools |
| Undo a board change | Use the undo arrow | Ctrl+Z or Cmd+Z |
| Inspect a discovery | Open the book or right-click a card | Escape closes the current panel |
| Preserve progress | Settings → Export save | Import the JSON on the destination device |

Progress lives in the browser’s IndexedDB. A file opened from disk, a localhost tab and a public website can each have different saves. Export before changing browsers, clearing storage or switching devices. Undo restores the board and preserves unlocked items.

## Run locally

The repository includes a [self-contained HTML build](Merge%20Conflict.html). Download it and open it directly for offline play. The full app uses Node.js 22.10 or newer, Next.js and React. The trained browser assets are included, so the game runs without Python or a GPU.

```bash
git clone https://github.com/Ojasvvv/MergeConflict.git
cd MergeConflict
npm ci
npm run dev
```

Open the URL printed by Next.js. For a production build, use the following commands in the project root.

```bash
npm run build
npm start -- -H 127.0.0.1 -p 3091
```

The local production address is [127.0.0.1:3091](http://127.0.0.1:3091). Run `npm run offline` to regenerate the downloadable HTML after changing the game.

## Enable online play

The web game automatically uses configured services. Players never have to select a model. In a fresh checkout, copy `.env.example` to `.env.local` and supply your own credentials. Keep that file private.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection for shared results, limits and world firsts |
| `CEREBRAS_API_KEY` | Primary server-side Cerebras credential for Qwen 3.8 27B |
| `CEREBRAS_API_KEY_2` through `CEREBRAS_API_KEY_5` | Optional additional credentials for rotation and failover |
| `DAILY_LIMIT` | Shared inference attempt budget, default 500 per UTC day |
| `SITE_URL` | Your public HTTPS game URL. Update the example value for your deployment. |

Run `npm run db:setup` once on a fresh database using the local environment file. Restart the app, then open [the local configuration endpoint](http://127.0.0.1:3091/api/first). It reports whether services are configured and which public link will appear in shares. Restart or redeploy after changing the environment. Rebuild the offline file if you change its public share address.

| Configuration | What works |
|---|---|
| Standalone HTML or web app without credentials | Built-in recipes, local inference, challenges, personal progress, save import and export |
| Web app with database | All of the above plus verified world firsts |
| Web app with database and Cerebras credentials | All of the above plus automatic shared and generated recipes for unfamiliar pairs |

The server rotates distinct keys and skips credentials on cooldown. A shared HTTP 429 pauses the pool according to Retry-After. [Cerebras documents organization-wide limits](https://inference-docs.cerebras.ai/support/rate-limits). Additional credentials do not multiply an organization’s allowance. A service failure leaves the board playable and offers a local answer when one is available.

### Hosting and privacy

Use a Next.js host that runs Node.js route handlers. Put secrets in its server environment. A static host can serve the offline game. Online shared recipes and awards require the two API routes. Check `/api/first` on your public domain after deployment, then test sharing from a phone. The configured project address is [mergeconflict.ojasv.tech](https://mergeconflict.ojasv.tech/).

An unsolved online pair can send two item names to Cerebras. Accepted online results are shared across players. The server uses a hashed, minute-specific address bucket for rate limiting. Award verification sends the required recipe ancestry and an anonymous retry token. The winning token is stored as a hash. Your complete save stays in the browser.

## How a recipe is made

```text
Two ingredients
  ├─ Built-in rule or a saved result → show immediately
  ├─ Previously loaded shared result → show immediately
  └─ Unresolved pair in online free play
       └─ Server cache → PostgreSQL lookup → Qwen if needed
            ├─ Valid result → store atomically and return it
            └─ Miss or failure → try the trained browser model
```

The offline version runs the local model directly for uncovered pairs. Challenges use fixed rules to keep their goals reproducible. A pair has the same key in either order. The browser can handle four different pending recipes, and the server coalesces duplicate requests. While one pair is mixing, keep dragging cards or searching.

The game ships **5,273 packaged items**, **53,947 explicit recipes** and **42 challenges**. Family rules expand those rows to more than four million successful deterministic pairs in the [recorded audit](recipe-audit.json). The optional online generator uses Qwen with reasoning disabled, two short candidates and a strict validator. It can use a meme or a bit of slang when it fits both ingredients.

### What runs on your device

A small quantized classifier recognizes familiar patterns. The project also trained a 101.8-million-parameter retrieval network on 1,867,580 constructed clue examples and a smaller semantic model. Their compiled scores help the browser rank possible answers without downloading the training checkpoints.

In one laptop Chromium run, 1,000 warm local predictions measured 0.1 ms median and 0.2 ms p95. Fresh network requests take much longer. See the [measurement notes](HANDOFF.md#measured-performance-and-diagnostics) for the workloads and limitations. The [training report](training/MODEL.md) explains why a high score on familiar pairs can coexist with weak answers on new relationships.

## Test and contribute

```bash
npm test
npm run offline
npx playwright install chromium
node playtest.mjs
npm run build
npm start -- -H 127.0.0.1 -p 3091
```

From a second terminal in the repository, run the browser suite against the production build.

```bash
TEST_URL=http://127.0.0.1:3091 npm run test:browser
```

The suite covers the mobile board, long discovery paths at 14 screen sizes, concurrent requests, failure recovery, the five-second award notification, sharing, persistence, dark mode and all challenges. It intercepts game services. For live experiments use a separate test database, since successful recipes and awards persist.

| Command | What it checks |
|---|---|
| `npm run audit` | Recomputes the exhaustive deterministic recipe audit |
| `node timing.mjs` | Measures offline startup and repeat merges in Chromium |
| `node pool.test.mjs` | Simulates rotating credentials, failures, daily budgets and throttling |
| `npm run test:model` | Checks compiled weights, coverage and local browser latency against a running app |
| `npm run cerebras:check -- "Zombie Process" "Rubber Duck"` | Sends a real direct request. Uses provider quota and bypasses shared storage. |

### Where to make changes

| Area | Files |
|---|---|
| Board and interactions | [Page](app/page.jsx), [panels](app/panels.jsx), [styles](app/style.css) |
| Game content | [Catalog](app/game.mjs), [product families](app/products.mjs), [compiled engine](app/engine.mjs) |
| Local inference | [Classifier](app/pair-model.mjs), [ranker](app/topic-model.mjs), [associations](app/associations.mjs) |
| Online recipes | [Craft API](app/api/craft/route.js), [Qwen transport](app/api/craft/cerebras.mjs), [validation](app/api/craft/quality.mjs) |
| World firsts | [Claim verification](app/api/first/claim.mjs), [share artwork](app/achievement.jsx), [schema](schema.sql) |
| Project history and operation | [Detailed handoff](HANDOFF.md), [training sources](training/SOURCES.md), [third-party notices](licenses/) |

If you find a strange combination, include both ingredient names, the result, the game mode and a short explanation of what you expected. For layout issues, a screenshot and the viewport size help. Leave credentials and private saves out of reports.

Built by [Ojasv Kushwah](https://github.com/Ojasvvv). If Merge Conflict made you laugh or cost you a productive afternoon, you can [buy me a coffee](https://www.buymeacoffee.com/ojasvv) to help cover inference costs.

<details>
<summary>Game design and language references</summary>

Original jokes and recipes draw on contemporary usage documented by [Know Your Meme](https://trending.knowyourmeme.com/editorials/guides/what-does-larp-or-larping-mean-the-role-playing-terms-turned-slang-explained), [Teacher Tapp](https://teachertapp.com/articles/from-aura-farming-and-larping-to-dagestan-and-mewing-a-teachers-guide-to-this-years-slang/), [Quartz](https://qz.com/ai-slang-terms-explained), [GramBook](https://grambook.app/blog/2026-brainrot-dictionary/) and the [token leaderboard](https://tokenmaxxing.sh/).

</details>
