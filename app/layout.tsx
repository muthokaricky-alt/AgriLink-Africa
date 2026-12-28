import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "AgriLink Africa: connecting crop farmers, buyers and services",
  description: "A Kenyan agritech venture in development, designed to link farm records, buyers and agricultural services.",
  openGraph: { title: "AgriLink Africa", description: "Farm records, buyers and services, connected. Kenya first.", type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const nav = [["approach", "Approach"], ["who", "Who it’s for"], ["roadmap", "Roadmap"], ["about", "About"], ["join", "Get involved"]];
  return (
    <html lang="en"><body>
      <a className="skip" href="#main">Skip to content</a>
      <header><a className="logo" href="/">AgriLink Africa</a>
        <nav aria-label="Main">{nav.map(([id, t]) => <a key={id} href={`/#${id}`}>{t}</a>)}</nav></header>
      <main id="main">{children}</main>
      <footer><b>AgriLink Africa</b><span>A venture concept in pre-validation, Kenya.</span>
        <span>Contact: hello@example.com (placeholder)</span><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></footer>
    </body></html>
  );
}
