import { SITE_URL } from "../lib/siteUrl";

// Served at /robots.txt: search engines may read the public pages, not the
// signed-in ones, and are pointed to the sitemap.
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/contribute",
        "/my-entries",
        "/review",
        "/login",
        "/signup",
        "/entries/*/edit",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
