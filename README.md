<h1 align="center">Merge Conflict</h1>

<p align="center">
  <strong>How many deadlines does it take to quit software and raise goats?</strong>
</p>

<p align="center">
  <a href="https://mergeconflict.ojasv.tech/"><strong>Play at mergeconflict.ojasv.tech ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/Ojasvvv/MergeConflict/raw/refs/heads/main/Merge%20Conflict.html">Download for offline play</a>
  &nbsp; · &nbsp;
  <a href="#architecture">Architecture</a>
  &nbsp; · &nbsp;
  <a href="DEPLOYMENT.md">Deploy your own</a>
</p>

[![A gameplay recording. Drag Time onto Time to discover Deadline, double Deadline to get Burnout, then double Burnout to become a Goat Farmer.](docs/images/three-merges.gif)](https://mergeconflict.ojasv.tech/)

You get four cards. **Electricity, Logic, Human and Time.** Drag two together or tap them in your inventory. Keep whatever you make and use it in the next merge. A few minutes later you’re trying to figure out how a perfectly reasonable side project turned into Abandonware.

**5,273 built-in items · 4,044,425 working pairs · 42 challenges · 180 world firsts**

## Your first pull request

Try making **Merge Conflict** in six merges. Every ingredient you unlock stays in your inventory, so you can use the same card on both sides.

<details>
<summary>One hint</summary>

You need two branches. Start by putting a human and some logic in the same room.

</details>

<details>
<summary>Show the six moves</summary>

| Move | Combine | Unlock |
| ---: | --- | --- |
| 1 | Human + Logic | Brain |
| 2 | Brain + Human | Developer |
| 3 | Human + Human | Team |
| 4 | Developer + Team | Git |
| 5 | Git + Git | Branch |
| 6 | Branch + Branch | Merge Conflict |

</details>

## Pick your next obsession

- **Beat a friend to a world first.** Each of the 180 trophies has one winner across the whole site. Get there first and share the story card. The server checks every merge in your path.
- **Make Coffee in three moves.** Challenges give you a target, a fresh board and a move budget. Your free-play board will be right where you left it.
- **Explain yourself.** Open a discovery and copy the entire chain of decisions that led you to Tech Debt. Compare paths with a friend.
- **Go off script.** Try an odd pair in online free play. If the game accepts a new recipe, the next player who tries that pair gets the same result. Gold sparks point out built-in discoveries you’ve missed.

<p align="center">
  <img src="docs/images/phone-play.png" width="30%" alt="Discovering Touch Grass after a four-merge chain in mobile dark mode">
  <img src="docs/images/challenges.png" width="30%" alt="Challenge picker with goals and move budgets">
  <img src="docs/images/discovery.png" width="30%" alt="The route from Logic Gate through Ruined Weekend to Tech Debt">
</p>

**No account required.** Your browser saves your board automatically. Use **Settings → Export save** before changing devices or switching from the offline file to the website. Import it on the other side to pick up where you left off.

<details>
<summary>Controls and shortcuts</summary>

| Action | How |
| --- | --- |
| Combine | Drag one tile onto another or tap two ingredients |
| Find a card | Press `/` to search, then Enter to select the first match |
| Get unstuck | Choose a target from a collection, then press **Get a hint** |
| Inspect a card | Right-click it or open **Discoveries** |
| Move around | Drag empty space to pan and use the zoom controls to fit the board |
| Undo | Press Ctrl+Z or Cmd+Z to put the tiles back. You keep your discoveries. |
| Close a panel | Press Escape |

</details>

## Architecture

The game runs in the browser. Two Next.js routes manage the shared recipe book and the race for world firsts.

```mermaid
flowchart TD
  subgraph Client["Browser"]
    Board["React board and inventory"] --> Engine["Recipe index and family rules"]
    Board <-->|"Save and restore"| Saves[("IndexedDB")]
    Engine -->|"Known result"| Board
  end
  subgraph Server["Next.js on Node.js"]
    Craft["POST /api/craft"] --> Cache["Recipe cache and request deduplication"]
    Cache -->|"Unseen pair with a lease"| Generate["Generate and validate"]
    Award["POST /api/first"] --> Replay["Replay the discovery path"]
  end
  Engine -->|"Unresolved online pair"| Craft
  Board -->|"Eligible milestone"| Award
  Cache <-->|"Look up pair and reserve quota"| DB[("Neon PostgreSQL")]
  Generate <-->|"Two ingredient names"| Service["Cerebras"]
  Generate -->|"Commit accepted recipe"| DB
  Replay <-->|"Read recipes and claim trophy"| DB
```

### What happens when two cards touch?

1. **The browser looks first.** A build step packs 53,947 explicit recipes into a numeric index. Rules for related products expand that to over four million working pairs without listing every combination. The browser checks these rules, your saved recipes and a snapshot of up to 512 shared answers. Challenges use only the built-in rules.
2. **One pair gets one key.** `Coffee + Code` and `Code + Coffee` share a lookup. The board can keep four different requests in flight. Duplicate requests share work inside a server process. A short PostgreSQL lease coordinates separate processes.
3. **Only an unseen online pair needs generation.** The server sends the two titles to Cerebras. It checks suggestions for repeated ingredients, weak word splices, invalid names and malformed emoji. It stores the accepted item and recipe together before replying. A failed attempt leaves the pair available for a retry.
4. **World firsts have their own route.** The server starts with the four original cards and replays the submitted path against built-in and stored recipes. A unique database key awards the trophy to one player. A retry token lets that player recover the receipt if the response was lost.

### How fast is a merge?

A built-in **Electricity + Human** merge took **1.7 ms** at the median and **8.3 ms** at the 95th percentile across 84 scripted merges in desktop Chromium at a phone-sized viewport. That measures the second click to the board update. Fresh online recipes also wait for the network, generation and database writes. See [the measurements](HANDOFF.md#measured-performance-and-diagnostics) for both paths.

### Tech stack

| Layer | Technology | Job |
| --- | --- | --- |
| Web app | Next.js 16 App Router, React 19, JavaScript and JSX | Board, inventory, challenges and server routes |
| Interaction | CSS, Pointer Events, SVG pixel art, Lucide React | Touch, keyboard and mouse controls, responsive layouts and dark mode |
| Typography and sound | Fontsource DM Sans, Space Grotesk and Caveat, Web Audio API | Bundled fonts and synthesized game sounds |
| Game engine | ES modules, typed arrays, Maps and Sets | Recipe lookup, product rules, hint paths and collection tracking |
| Personal progress | IndexedDB via `idb-keyval`, JSON import and export | Browser saves, preferences and portable progress |
| Sharing | Canvas 2D, Web Share API and Clipboard API | Portrait PNGs, text and discovery paths |
| Server | Node.js 24, Next.js Route Handlers, Fetch, Node Crypto | Validation, request sharing, timeouts, quotas and anonymous awards |
| Shared data | Neon PostgreSQL, `@neondatabase/serverless`, SQL | Durable recipes, generation leases, usage counters and winners |
| Online suggestions | Cerebras API | Short candidate names and emoji for unfamiliar pairs |
| Developer tools | TypeScript compiler, Node and React type definitions, Prettier | Type tooling and source formatting for the JavaScript project |
| Build and delivery | npm, webpack, esbuild, GitHub and optional Vercel hosting | Web production build, single-file offline game and deployment |

### Where things live

| If you want to change… | Start here |
| --- | --- |
| The board or mobile experience | [Game state and gestures](app/page.jsx) · [Panels](app/panels.jsx) · [CSS](app/style.css) |
| Built-in combinations | [Catalog](app/game.mjs) · [Product families](app/products.mjs) · [Crossovers](app/cross.mjs) |
| Lookup speed and hint paths | [Index builder](build-index.mjs) · [Browser engine](app/engine.mjs) |
| Shared recipes and error handling | [Craft route](app/api/craft/route.js) · [Cache and leases](app/api/craft/cache.mjs) · [Validation](app/api/craft/quality.mjs) |
| Trophies and sharing | [Milestones](app/milestones.mjs) · [Proof verification](app/api/first/claim.mjs) · [Share cards](app/achievement.jsx) |
| Storage and deployment | [Database schema](schema.sql) · [Environment template](.env.example) · [Deployment guide](DEPLOYMENT.md) |

## Run locally

Use Node.js 24 and npm. The built-in game and every challenge work without credentials.

```bash
git clone https://github.com/Ojasvvv/MergeConflict.git
cd MergeConflict
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For shared recipes and trophies, follow the [Neon and Cerebras setup](DEPLOYMENT.md#environment-variables).

| Command | Result |
| --- | --- |
| `npm run build` | Regenerates the recipe index and builds the production web app |
| `npm start` | Serves the production build |
| `npm run offline` | Bundles the game, fonts and styles into [Merge Conflict.html](Merge%20Conflict.html) |
| `npm run db:setup` | Creates tables and seeds milestones in a fresh database |

The [developer handoff](HANDOFF.md) covers save compatibility, API contracts, concurrency, performance measurements and failure recovery. Bundled assets have [third-party notices](licenses/).

---

Built by [Ojasv Kushwah](https://github.com/Ojasvvv). If you’ve managed to turn Coffee into a production incident, [send me the recipe](https://github.com/Ojasvvv/MergeConflict/issues/new) or [buy me the next coffee](https://www.buymeacoffee.com/ojasvv).

**[Play Merge Conflict ↗](https://mergeconflict.ojasv.tech/)**
