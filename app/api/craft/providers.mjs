// Server only. Numbers start at 2 when the unnumbered key is used.
export const cerebrasModel = "qwen-3.8-27b";
export function keysFrom(env) {
  const first = env.CEREBRAS_API_KEY?.trim() || env.CEREBRAS_API_KEY_1;
  return [
    ...new Set(
      [first, ...[2, 3, 4, 5].map((n) => env["CEREBRAS_API_KEY_" + n])]
        .map((k) => k?.trim())
        .filter(Boolean),
    ),
  ];
}
export function hasCerebras(env) {
  return Boolean(env.DATABASE_URL && keysFrom(env).length);
}
