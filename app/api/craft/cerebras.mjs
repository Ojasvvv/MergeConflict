// Server only. A pool is shared by requests in this worker. No key leaves it
// except in the Authorization header sent directly to Cerebras.
const endpoint = "https://api.cerebras.ai/v1/chat/completions";
const unavailable = { error: "Cloud unavailable" };
const cooling = {
  error: "Cerebras is cooling down. Built-in recipes still work.",
};

function retryDelay(header) {
  if (Number(header) > 0) return Number(header) * 1000;
  const date = Date.parse(header);
  return date > Date.now() ? date - Date.now() : 60000;
}

export function createGenerator() {
  const cooldown = new Map();
  let cursor = 0;
  let blocked = 0;
  const ready = (key) => (cooldown.get(key) || 0) <= Date.now();
  generate.available = (keys) =>
    Date.now() >= blocked && (!keys || keys.some(ready));
  return generate;

  async function generate(input, body, allow, request = fetch, recovery) {
    const keys = Array.isArray(input) ? input : [input];
    if (!generate.available(keys)) return cooling;
    const deadline = Date.now() + 5000;
    let retried = false;
    function recover() {
      if (!recovery || retried || deadline - Date.now() < 500) return false;
      retried = true;
      body = recovery.body();
      return true;
    }
    // At most one trip per key plus one short recovery. Never send speculative
    // parallel requests. Each attempt must have a separate budget reservation.
    for (let attempt = 0; attempt < keys.length + 1; attempt++) {
      if (Date.now() < blocked) return cooling;
      if (deadline - Date.now() < 300) break;
      let key;
      for (let n = 0; n < keys.length; n++) {
        const candidate = keys[cursor++ % keys.length];
        if (ready(candidate)) {
          key = candidate;
          break;
        }
      }
      if (!key) break;
      if (!(await allow())) return { error: "Cloud quota reached today" };
      const remaining = deadline - Date.now();
      if (remaining < 1) break;
      try {
        const res = await request(endpoint, {
          method: "POST",
          signal: AbortSignal.timeout(
            Math.min(remaining, retried ? 2600 : 2200),
          ),
          headers: {
            Authorization: "Bearer " + key,
            "Content-Type": "application/json",
          },
          body,
        });
        if (res.status === 429) {
          // The organization may share one rate bucket across all keys.
          blocked = Math.max(
            blocked,
            Date.now() + retryDelay(res.headers.get("retry-after")),
          );
          return cooling;
        }
        if ([401, 403].includes(res.status)) {
          cooldown.set(key, Date.now() + 300000);
          continue;
        }
        if (res.status >= 500 || [408, 498, 499].includes(res.status)) {
          cooldown.set(key, Date.now() + 10000);
          continue;
        }
        if (res.ok) {
          let value;
          try {
            const choice = (await res.json())?.choices?.[0];
            if (!choice?.finish_reason || choice.finish_reason === "stop")
              value = JSON.parse(choice?.message?.content);
          } catch (error) {
            if (!(error instanceof SyntaxError)) throw error;
          }
          if (value && typeof value === "object" && !Array.isArray(value)) {
            const result = recovery
              ? recovery.normalize(value, retried)
              : value;
            if (result) return { value: result };
          }
        } else if (
          res.status !== 400 ||
          (await res.json().catch(() => null))?.error?.code !==
            "json_validate_failed"
        ) {
          return {
            error:
              "Cerebras could not process this request (HTTP " +
              res.status +
              ").",
          };
        }
        if (!recover())
          return {
            error: "Cerebras returned an unreadable recipe. Try again.",
          };
      } catch (error) {
        if (error?.name === "TimeoutError" && recover()) continue;
        cooldown.set(key, Date.now() + 10000);
      }
    }
    return unavailable;
  }
}
export const cerebrasGenerate = createGenerator();
