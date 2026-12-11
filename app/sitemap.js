import { SITE_URL } from "../lib/siteUrl";
import { createClient } from "../lib/supabase/server";

// Served at /sitemap.xml: the homepage and every published entry, so search
// engines know which pages exist.
export default async function sitemap() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("entries")
    .select("id, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) console.error("Sitemap could not load entries:", error);

  return [
    { url: SITE_URL },
    ...(data ?? []).map((entry) => ({
      url: `${SITE_URL}/entries/${entry.id}`,
      lastModified: entry.created_at,
    })),
  ];
}
