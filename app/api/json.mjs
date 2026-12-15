// Both game endpoints accept small, same-origin JSON objects. Bound the
// stream even when the sender cannot provide a Content-Length.
export async function readGameRequest(request, limit) {
  const media = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (media !== "application/json") return new Response(null, { status: 415 });
  if (request.headers.get("sec-fetch-site") === "cross-site")
    return new Response(null, { status: 403 });
  if (!request.body) return new Response(null, { status: 400 });

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      if (text.length > limit) {
        void reader.cancel().catch(() => {});
        return new Response(null, { status: 413 });
      }
    }
    const data = JSON.parse(text + decoder.decode());
    if (data && typeof data === "object" && !Array.isArray(data)) return data;
  } catch {
    // Invalid JSON, invalid UTF-8 or an interrupted request.
  } finally {
    reader.releaseLock();
  }
  return new Response(null, { status: 400 });
}
