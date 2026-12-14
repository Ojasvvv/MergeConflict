import { cerebrasModel } from "./providers.mjs";
import { extraCards } from "../../associations.mjs";
import { art, base } from "../../engine.mjs";

export const slug = (n) =>
  n
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");
const names = new Map(
  [...base, ...Object.keys(art), ...extraCards.keys()].map((n) => [slug(n), n]),
);
for (const [alias, name] of Object.entries({
  js: "JavaScript",
  ts: "TypeScript",
  k8s: "Kubernetes",
  postgresql: "Postgres",
  reactjs: "React",
  ml: "Machine Learning",
}))
  names.set(alias, name);
const catalog = new Set([...base, ...Object.keys(art), ...extraCards.keys()]);
export const canonical = (name) =>
  catalog.has(name) ? name : names.get(slug(name));

const compactRetry =
  'Give a witty dev consequence of both clues. Avoid their words. JSON only {"name":"short title","emoji":"one emoji"}.';

const suggestions =
  'Combine both clues. Rank 2 specific real dev terms, objects or consequences, 1-3 words. Memes, slang and wit welcome when apt. No splices or explanations. JSON {"candidates":[{"name":"short noun","emoji":"one Unicode emoji"}]}.';

export function craftBody(a, b, retry = false) {
  return JSON.stringify({
    model: cerebrasModel,
    reasoning_effort: "none",
    max_completion_tokens: 96,
    temperature: 0.4,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: retry ? compactRetry : suggestions,
      },
      { role: "user", content: JSON.stringify([a, b].sort()) },
    ],
  });
}
export function craftRecovery(a, b) {
  return {
    body: () => craftBody(a, b, true),
    normalize(value, retried) {
      const candidates = Array.isArray(value.candidates)
        ? value.candidates
        : [value];
      const card = selectCraft({ candidates }, a, b);
      if (card) return { candidates: [card] };
      return retried ? { candidates: [] } : null;
    },
  };
}

const unsafe =
  /\b(?:porn|nude|sex|suicide|nazi|kill|rape|gore)\b|https?:|www\./i;
export const clean = (s) =>
  typeof s === "string" &&
  s.trim().length > 0 &&
  s.length <= 42 &&
  !/[|<>\p{Cc}\p{Cf}]/u.test(s);
const segments = new Intl.Segmenter("en", { granularity: "grapheme" });
const letters = (s) => slug(s).replace(/[^\p{L}\p{N}]/gu, "");

// Catch both full concatenations and clipped blends such as Reg + Test.
// Known catalog names are resolved before applying these heuristics.
function blend(name, a, b) {
  const result = letters(name);
  const inputWords = new Set(
    (a + " " + b)
      .toLowerCase()
      .match(/[a-z0-9]+/g)
      ?.map((w) => w.replace(/s$/, "")),
  );
  const words = name.toLowerCase().match(/[a-z0-9]+/g);
  if (
    words?.every(
      (w) =>
        inputWords.has(w.replace(/s$/, "")) ||
        [
          "the",
          "a",
          "and",
          "of",
          "with",
          "for",
          "in",
          "on",
          "to",
          "by",
          "vs",
          "vibes",
          "mode",
          "edition",
          "system",
        ].includes(w),
    )
  )
    return true;
  if (
    !result ||
    /^(?:none|null|unknown|undefined|something|solution|innovation|technology|combination|fusion|noresult|na)$/i.test(
      result,
    )
  )
    return true;
  if (
    /^[A-Z]{2,7}$/.test(name) &&
    [a + " " + b, b + " " + a].some(
      (pair) =>
        pair
          .match(/\b[a-z]/gi)
          ?.join("")
          .toUpperCase() === name,
    )
  )
    return true;
  if (/\bv?\d+\.\d+$/.test(name)) return true;
  for (const [first, second] of [
    [a, b],
    [b, a],
  ]) {
    const x = letters(first),
      y = letters(second);
    if (!x || !y) continue;
    if (
      ["bot", "gpt", "pro", "fusion", "combo", "plus", "ai", "ify"].some(
        (s) => result === x + s,
      )
    )
      return true;
    if (result === x + y && !/\s/.test(name)) return true;
    for (let i = Math.min(x.length, result.length - 2); i >= 2; i--) {
      const head = result.slice(0, i),
        tail = result.slice(i);
      if (
        x.startsWith(head) &&
        (y.startsWith(tail) || y.endsWith(tail)) &&
        (head !== x || tail !== y)
      )
        return true;
    }
  }
  return false;
}

export function selectCraft(value, a, b) {
  const options = Array.isArray(value?.candidates)
    ? value.candidates.slice(0, 2)
    : [];
  for (const option of options) {
    if (!clean(option?.name)) continue;
    const raw = option.name.trim().replace(/\s+/g, " ");
    const known = canonical(raw);
    const name = known || raw;
    if (
      name.length > 32 ||
      ["regtest", "moodmerge", "zenmerge"].includes(slug(name)) ||
      [a, b].some((n) => slug(n) === slug(name)) ||
      unsafe.test(name)
    )
      continue;
    if (extraCards.has(known)) return { name, ...extraCards.get(known) };
    if (known && art[known]) return { name, emoji: art[name] };
    if (blend(name, a, b)) continue;
    const emoji = option.emoji;
    if (
      typeof emoji !== "string" ||
      emoji.length > 16 ||
      !/^\p{Extended_Pictographic}/u.test(emoji) ||
      [...segments.segment(emoji)].length !== 1
    )
      continue;
    return { name, emoji };
  }
  return null;
}
