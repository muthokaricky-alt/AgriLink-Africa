// Form endpoint: validates, filters bots and stores submissions in Cloudflare KV.
export default {
  async fetch(req, env) {
    const cors = { "Access-Control-Allow-Origin": env.SITE_ORIGIN, "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST" };
    const reply = (status) => new Response(null, { status, headers: cors });
    if (req.method === "OPTIONS") return reply(204);
    if (req.method !== "POST" || req.headers.get("Origin") !== env.SITE_ORIGIN) return reply(403);
    const ip = req.headers.get("CF-Connecting-IP") || "unknown";
    if (env.LIMITER && !(await env.LIMITER.limit({ key: ip })).success) return reply(429);
    const text = await req.text();
    if (text.length > 6000) return reply(413);
    let d;
    try { d = JSON.parse(text); } catch { return reply(400); }
    if (d.website || d.consent !== "yes" || !d.name || !d.county || !d.message || !/^\S+@\S+\.\S+$/.test(d.email || "")) return reply(400);
    delete d.website;
    await env.SUBMISSIONS.put(`${new Date().toISOString()}-${crypto.randomUUID()}`, JSON.stringify(d));
    return reply(201);
  },
};
