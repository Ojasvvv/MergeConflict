import { key } from "./engine.mjs";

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
