export const dynamic = "force-static";
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return ["", "/privacy/", "/terms/"].map(p => ({ url: base + p }));
}
