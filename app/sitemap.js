import { localePath } from "../lib/localePath";
import { SITE_URL } from "../lib/siteUrl";
import { createClient } from "../lib/supabase/server";

// Each page once per language, each saying where its other version is.
function bothLanguages(path, lastModified) {
  const url = (language) =>
    `${SITE_URL}${localePath(path, language)}`.replace(/\/$/, "");
  const alternates = { languages: { en: url("en"), km: url("km") } };
  return ["en", "km"].map((language) => ({
    url: url(language),
    lastModified,
    alternates,
  }));
}

// Served at /sitemap.xml: the homepage and every published entry, in both
// languages, so search engines know which pages exist.
export default async function sitemap() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("entries")
    .select("id, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) console.error("Sitemap could not load entries:", error);

  return [
    ...bothLanguages("/"),
    ...(data ?? []).flatMap((entry) =>
      bothLanguages(`/entries/${entry.id}`, entry.created_at),
    ),
  ];
}
