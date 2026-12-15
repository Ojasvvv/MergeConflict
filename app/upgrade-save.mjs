import { base, key } from "./engine.mjs";

export function upgradeSave(save) {
  // Discard old provider switches. Configured web games use the same recipe service.
  if ("provider" in save || "cloud" in save) {
    save = { ...save };
    delete save.provider;
    delete save.cloud;
  }
  if (
    Object.values(save.extra || {}).some(
      (c) => c && ("description" in c || "settled" in c),
    )
  ) {
    save = {
      ...save,
      extra: Object.fromEntries(
        Object.entries(save.extra).map(([k, c]) => [
          k,
          { name: c.name, emoji: c.emoji },
        ]),
      ),
    };
  }
  const source = key("Regression", "Test");
  if (save.extra?.[source]?.name !== "RegTest") return save;
  const rename = (n) => (n === "RegTest" ? "Regression Testing" : n);
  const pair = (k) => key(...k.split("|").map(rename));
  const entry = (h) => ({ ...h, k: pair(h.k), c: rename(h.c) });
  const game = save.game;
  return {
    ...save,
    target: rename(save.target),
    pins: save.pins?.map(rename),
    game: {
      ...game,
      items: [...new Set(game.items.map(rename))],
      tiles: game.tiles.map((t) => ({ ...t, name: rename(t.name) })),
      history: game.history.map(entry),
      recent: game.recent?.map(entry),
    },
    extra: Object.fromEntries(
      Object.entries(save.extra)
        .filter(([k]) => k !== source)
        .map(([k, v]) => [pair(k), { ...v, name: rename(v.name) }]),
    ),
  };
}

// Validate the structures consumed by the board before replacing a good save.
export function parseSave(text, routes) {
  const data = JSON.parse(text);
  const record = (v) => v && typeof v === "object" && !Array.isArray(v);
  const title = (s) => typeof s === "string" && !!s.trim() && !s.includes("|");
  const titles = (a) => Array.isArray(a) && a.every(title);
  const pair = (s) =>
    typeof s === "string" &&
    s.split("|").length === 2 &&
    s.split("|").every(title);
  function board(g) {
    if (
      !record(g) ||
      !titles(g.items) ||
      !Array.isArray(g.first) ||
      !Array.isArray(g.tiles) ||
      !Array.isArray(g.history) ||
      !Number.isSafeInteger(g.count) ||
      g.count < 0
    )
      return false;
    const items = new Set(g.items);
    return (
      items.size === g.items.length &&
      base.every((n) => items.has(n)) &&
      g.tiles.every(
        (t) =>
          items.has(t?.name) && Number.isFinite(t.x) && Number.isFinite(t.y),
      ) &&
      g.history.every((h) => pair(h?.k) && title(h.c))
    );
  }
  if (
    !record(data) ||
    !board(data.game) ||
    !titles(data.wins) ||
    !record(data.extra) ||
    !Object.entries(data.extra).every(
      ([k, c]) =>
        pair(k) &&
        title(c?.name) &&
        (c.emoji == null || typeof c.emoji === "string"),
    ) ||
    (data.pins != null && !titles(data.pins)) ||
    (data.checked != null && !titles(data.checked)) ||
    (data.awards != null &&
      (!record(data.awards) ||
        !Object.values(data.awards).every(
          (d) => typeof d === "string" && Number.isFinite(Date.parse(d)),
        ))) ||
    (data.run != null &&
      (!board(data.run) ||
        !title(data.run.goal) ||
        !Object.hasOwn(routes, data.run.goal) ||
        data.run.limit !== routes[data.run.goal].length + 3 ||
        data.run.count >= data.run.limit))
  )
    throw new Error("Invalid save");
  return upgradeSave(data);
}
