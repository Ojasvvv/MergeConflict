export function publicSite(value) {
  try {
    if (typeof value !== "string" || !value.trim()) return null;
    const text = value.trim();
    const u = new URL(text.includes("://") ? text : "https://" + text);
    const host = u.hostname.replace(/\.$/, "");
    if (
      u.protocol !== "https:" ||
      u.username ||
      u.password ||
      u.search ||
      u.hash ||
      !host.includes(".") ||
      host.endsWith(".localhost") ||
      host.endsWith(".local") ||
      /^(127|10|0|192\.168|169\.254|172\.(1[6-9]|2\d|3[01]))\./.test(host)
    )
      return null;
    return u.href;
  } catch {
    return null;
  }
}

export function promote(text, site) {
  return site ? text + "\n\nTry this game here → " + site : text;
}
