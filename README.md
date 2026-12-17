# Tidewell: startup website template

A website for an early-stage startup: the problem, the product, traction, team, investors, jobs and contact, with a page for every open role. Next.js static export with Tailwind. The demo company is a fictional maker of packaging from farmed kelp.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-startup)

## What's included

- Hero with a hand-built SVG scene of the product's world (no stock photos)
- Problem, product formats with specs, and a three-step process
- Traction figures and a customer quote (marked as sample numbers)
- Team with short bios, and a "Backed by" block (marked as placeholder names)
- Jobs: a list on the home page, a `/jobs/` page and a page per role with an Apply by email button
- Contact form that posts to any form service, or opens the visitor's email app when none is set
- SEO: titles and descriptions per page, Open Graph and Twitter tags, `sitemap.xml`, `robots.txt`, icon
- Albert Sans and Martian Mono through `next/font`, no tracking, responsive down to 360px, visible focus styles, reduced motion respected

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in out/
pnpm preview    # serve the built site
```

## Make it yours

- **All the words, numbers, people and jobs:** `src/content/site.ts`. Add a job to the `jobs` array and its page appears at `/jobs/<slug>/`.
- **Sample and placeholder content:** the traction figures, the quote and the investor names are made up for the template and labeled as such on the page. Replace them with real ones or remove the sections from `src/app/page.tsx`.
- **Contact form:** set `NEXT_PUBLIC_FORM_ENDPOINT` to your form service's address (Formspree, Basin, a Supabase function or similar). It receives a normal form POST with name, email, company, topic and message. Without it, the form opens the visitor's email app with the message filled in, addressed to `site.email`.
- **Your address on the web:** set `NEXT_PUBLIC_SITE_URL` (or edit `site.url`) so the sitemap and social cards use absolute links.
- **Colours and fonts:** the `@theme` variables in `src/app/globals.css`; fonts in `src/app/layout.tsx`.
- **Pictures:** the hero scene is `src/components/KelpScene.tsx`. Replace it with your own image or product view. Replace `public/og.png` (1200x630) and `src/app/icon.svg`.

Copy `.env.example` to `.env.local` for local work. Both variables are optional and read at build time.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Where the contact form posts |
| `NEXT_PUBLIC_SITE_URL` | Your public address, for the sitemap and social cards |

## Deploy

Click the **Deploy to Cloudzyro** button above, or push your own copy to GitHub and connect it in the Cloudzyro console. The build command is `pnpm build` and the output folder is `out`. No server is needed.

## Stack

- [Next.js](https://nextjs.org) 16 with `output: "export"`
- [Tailwind CSS](https://tailwindcss.com) 4
- TypeScript

## License

MIT, see [LICENSE](./LICENSE).
