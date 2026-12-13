// Forwards to OpenRouter using a server-side key, so visitors need no key.
const ALLOWED = { "chat": "https://openrouter.ai/api/v1/chat/completions", "decisions": "https://openrouter.ai/api/alpha/decisions" };
const MODELS = ["anthropic/claude-sonnet-5.5", "typesafe/jev-1.14"];
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const url = ALLOWED[req.query.path];
  const key = process.env.OPENROUTER_API_KEY;
  if (!url) return res.status(400).json({ error: "Unknown path" });
  if (!key) return res.status(500).json({ error: "Server key not set. Paste your own OpenRouter key at the top." });
  const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  if (!MODELS.includes(body.model)) return res.status(400).json({ error: "Model not allowed" });
  if (body.max_tokens) body.max_tokens = Math.min(body.max_tokens, 8000);
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "authorization": "Bearer " + key }, body: JSON.stringify(body) });
  res.status(r.status).setHeader("content-type", "application/json").send(await r.text());
}
