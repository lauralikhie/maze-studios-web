# Maze Studio — Website Development Agency

Commercial, conversion-focused website for **Maze Studio**, built with React, Vite, TypeScript, Tailwind CSS, Motion, GSAP ScrollTrigger, Lenis, and React Router.

## Local Development

```bash
npm install
cp .env.example .env.local
# Add VITE_WEB3FORMS_ACCESS_KEY or VITE_LEAD_FORM_ENDPOINT in .env.local
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
```

## Centralized Configuration

Update branding, contact details, WhatsApp number, pricing placeholders, and social links in:
- `src/config/siteConfig.ts`

Update domain URLs before launch in:
- `index.html` (`canonical`, `og:url`, JSON-LD)
- `public/robots.txt`
- `public/sitemap.xml`

## Deployment (GitHub → Vercel or Netlify)

1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Maze Studio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Connect the repository in **Vercel** or **Netlify** (`npm run build`, output directory `dist`).
3. Add environment variables in your hosting dashboard:
   - `VITE_WEB3FORMS_ACCESS_KEY` (or `VITE_LEAD_FORM_ENDPOINT`)
   - `VITE_SITE_URL`
4. Attach your custom domain and update `siteConfig.ts` + `sitemap.xml` + `robots.txt` + `index.html`.
