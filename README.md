# Tommy V's Painting website

Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui, exported as static files for Cloudflare Pages.

## Develop
    npm install
    npm run dev

## Build
    npm run build      # writes the static site to out/

Cloudflare Pages settings: build command `npm run build`, output directory `out`.

## Environment
- `NEXT_PUBLIC_WEB3FORMS_KEY`: access key for the estimate form (set in Cloudflare Pages environment variables). Without it the form asks visitors to call or text instead.

## Content
- Business details, services and process steps: `src/lib/site.ts`
- FAQ: `src/lib/faq.ts`
- Share images: `public/og/` (1200x630), icons: `public/brand/`
