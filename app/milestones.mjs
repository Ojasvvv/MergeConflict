// The built-in race is curated. Verified online results qualify separately.
export const categories = {
  "Languages & frameworks":
    "C|C++|Java|JavaScript|TypeScript|Python|Rust|HTML|CSS|React|Next.js|Node.js|Django|Spring|Tailwind|Styled Components|Bash|SQL|VBA|Full Stack",
  "Dev tools":
    "Open Source|GitHub|GitLab|Pull Request|Code Review|Merge Conflict|Git Blame|Actions|CI/CD|VS Code|Vim|Emacs|Cursor|Copilot|CodePen|Codespaces|Replit|npm|Yarn|Windsurf",
  Infrastructure:
    "Linux|Windows|Docker|Kubernetes|AWS|Lambda|Azure|GCP|Vercel|Cloudflare|SSH|DNS|HTTPS|Microservices|Grafana|Sentry|Postman|Swagger|API|Localhost",
  "Data & AI":
    "Postgres|MongoDB|Redis|Neon|Supabase|Firebase|NumPy|Pandas|Jupyter|ChatGPT|Codex|Perplexity|Nvidia|Suno|Hallucination|Voice Clone|Image Generator|Context Window|Compaction|Big Data",
  "Build & ship":
    "Figma|Photoshop|Canva|Premiere|Jira|Notion|Confluence|Trello|Linear|Slack|Teams|Loom|Calendly|Google Docs|Airtable|Excel|Stripe|Shopify|LeetCode|HackerRank",
  "Internet icons":
    "Firefox|Chrome|Gmail|Reddit|Discord|LinkedIn|Instagram|YouTube|Netflix|TikTok|Twitch|Spotify|Telegram|WhatsApp|Snapchat|SoundCloud|Medium|Substack|Amazon|Uber",
  "Games & culture":
    "Unity|Godot|Steam|Goat Simulator|LAN Party|Easter Egg|Escape Room|This Game|Octocat|CatGPT|QuackGPT|GoatGPT|CryptoKitties|Contribution Art|Mechanical Keyboard|GarageBand|Lo-fi|Duolingo|Inbox Zero|Indie Hacker",
  "Famous bugs":
    "Segfault|Deadlock|Heisenbug|Distributed Bug|Callback Hell|Infinite Render|NaN|Undefined|IE11|Dependency Hell|Specificity War|!important|Z Index|Password123|Works Locally|Lasagna Code|10x Bugs|Git Crisis|Overengineering|Tutorial Hell",
  "Dev lore":
    "10x Developer|Vibe Coding|Build in Public|Founder Mode|Tech Twitter|Dead Internet|AI Slop|Slop Factory|Tokenmaxxing|Aura Farming|Brainrot|Canon Event|Deep Lore|Main Character|Let Him Cook|Rage Quit|GOAT|Impostor Syndrome|Purple SaaS|Touch Grass",
};
export const milestoneRows = Object.entries(categories).flatMap(
  ([category, list]) =>
    list.split("|").map((element) => ({ element, category })),
);
export const milestones = milestoneRows.map((row) => row.element);

// Send only ancestors of this merge, in the order the player found them.
export function proof(history, pair) {
  const needed = new Set(pair.split("|"));
  const path = [pair];
  const original = new Map();
  for (const entry of history)
    if (!original.has(entry.c)) original.set(entry.c, entry.k);
  for (const [result, k] of [...original].reverse()) {
    if (!needed.has(result)) continue;
    path.push(k);
    for (const ingredient of k.split("|")) needed.add(ingredient);
  }
  return path.reverse();
}
