# AgriLink Africa website
Next.js (App Router, TypeScript) static site. Venture status: concept / pre-validation.

## Run locally (Node 20.9+)
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # output in out/

## Push to GitHub
    git init && git add . && git commit -m "Initial website"
    git branch -M main
    git remote add origin https://github.com/muthokaricky-alt/AgirLink-Africa.git
    git push -u origin main

## Deploy on Cloudflare Pages
Workers & Pages > Create > Pages > Connect to Git. Build command `npm run build`, output directory `out`,
variable `NODE_VERSION=22`. After the first deploy set `NEXT_PUBLIC_SITE_URL` to the site URL and redeploy.

## Connect the form
    cd worker
    npx wrangler kv namespace create SUBMISSIONS   # paste the id into wrangler.toml
    # set SITE_ORIGIN to the exact site URL, no trailing slash
    npx wrangler deploy
Set `NEXT_PUBLIC_FORM_ENDPOINT` to the Worker URL in Pages and redeploy. Read submissions in the Cloudflare
dashboard under KV. Without the variable the form runs in a clearly labelled demo mode.
Spam protection: hidden honeypot, origin check, size limit, per-IP rate limit. Add Turnstile if spam appears.

Pages serves static files; the Worker holds the only server code. Cloudflare also supports static assets on
Workers, which is an alternative if you want one deployment for both.

## Before launch
- Replace hello@example.com; have the privacy and terms drafts reviewed; check ODPC registration duties.
- Confirm the name and domain are available. Add your own or properly licensed photos (none are included).
- Add a 1200x630 app/opengraph-image.png for link previews.
