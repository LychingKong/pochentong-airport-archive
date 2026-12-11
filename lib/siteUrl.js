// The public address of the site, for the sitemap, robots.txt and link
// previews. Vercel provides the production domain by itself; set
// NEXT_PUBLIC_SITE_URL only if you add a custom domain.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
