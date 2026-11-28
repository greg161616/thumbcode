# Thumbcode — Official Website

Official website for **Thumbcode**, an independent software development brand in the Philippines founded by **Greg Tomco**.

Tagline: *Digital Solutions at Your Fingertips.*

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**
- **React Router**
- **Cloudflare Pages** (static hosting + route-level SEO HTML generation)

## Project Structure

- `public/` — Static assets (`favicon.svg`, `logos/`, `projects/`, `images/`, `robots.txt`, `_redirects`)
- `src/config/site.ts` — Centralized website configuration (brand info, contact links, rebranding metadata, Project Five slots, form endpoints)
- `src/data/` — Editable local TypeScript data for services, portfolio projects, FAQ, and process steps
- `src/components/` — Layout, navigation, animations, and reusable UI components
- `src/pages/` — All application routes (`/`, `/services`, `/portfolio`, `/portfolio/:slug`, `/about`, `/project-five`, `/contact`, `/rebranding`, `/privacy-policy`, and 404)
- `scripts/generate-seo.mjs` — Post-build script generating route-specific Open Graph / canonical HTML files, `sitemap.xml`, and `robots.txt`

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your values (optional for local preview):
   ```bash
   cp .env.example .env
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Production Build & Linting

Run TypeScript check, Vite production build, and SEO route generation:

```bash
npm run build
```

Run linter:

```bash
npm run lint
```

Preview the production build locally:

```bash
npm run preview
```

## Required Configuration Before Publishing

Update `src/config/site.ts` or set the corresponding `VITE_*` environment variables in `.env` / Cloudflare Pages:

- `VITE_SITE_URL` — Your production URL (e.g. `https://thumbcode.pages.dev` or custom domain) for canonical links, Open Graph URLs, and `sitemap.xml`
- `VITE_FACEBOOK_PAGE_URL` — Official Thumbcode Facebook Page URL
- `VITE_MESSENGER_URL` — Official Messenger link (`https://m.me/...`)
- `VITE_CONTACT_EMAIL` — Business email address
- `VITE_CONTACT_PHONE` — Business contact number (if desired)
- **Rebranding Page (`/rebranding`)**:
  - `VITE_PREVIOUS_FB_PAGE_NAME` — Exact previous Facebook Page name
  - `VITE_REBRANDING_DATE` — Effective rebranding date
  - `VITE_REBRANDING_POST_URL` — Link to the public Facebook rebranding announcement post
- **Optional Form Endpoints** (if not set, forms validate locally and generate a formatted message to copy and send via Messenger/Email):
  - `VITE_PROJECT_FIVE_FORM_URL`
  - `VITE_CONTACT_FORM_URL`
- **Logo Replacement**: Replace `public/logos/thumbcode-logo.svg` and `public/favicon.svg` with your final exported logo files if desired.

## Cloudflare Pages Deployment

### Option 1: GitHub Integration (Recommended)

1. Push this repository to GitHub.
2. Open the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and configure:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add your `VITE_*` environment variables under **Settings** → **Environment variables**.
5. Deploy. Your site will be live on a free `*.pages.dev` subdomain (e.g., `thumbcode.pages.dev`).

### Option 2: Direct CLI Deployment with Wrangler

```bash
npx wrangler pages deploy dist --project-name thumbcode
```

### Custom Domain

In Cloudflare Pages → **Custom domains**, add your domain and follow the DNS instructions to enable automatic HTTPS.
