import { cache } from "react";
import { notFound } from "next/navigation";

import collection from "../../../collection.config.js";
import BackLink from "../../../components/BackLink";
import BoardingPass from "../../../components/BoardingPass";
import EntryOwnerActions from "../../../components/EntryOwnerActions";
import EntryReviewNote from "../../../components/EntryReviewNote";
import Header from "../../../components/Header";
import { languageAlternates } from "../../../lib/localePath";
import { serverLanguage } from "../../../lib/serverLanguage";
import { createClient } from "../../../lib/supabase/server";
import { collectionText } from "../../../lib/translations";
import styles from "./page.module.css";

function formatDate(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

function transformEntry(dbEntry) {
  return {
    id: dbEntry.id,
    title: dbEntry.title || "",
    description: dbEntry.description || "",
    date: formatDate(dbEntry.created_at),
    story: dbEntry.story || "",
    tags: dbEntry.tags ? dbEntry.tags.split(",").map((t) => t.trim()) : [],
    images: dbEntry.images
      ? dbEntry.images.split(",").map((img) => img.trim())
      : [],
    contributor: dbEntry.contributor || "",
    translations: {
      km: {
        title: dbEntry.title_km || "",
        description: dbEntry.description_km || "",
        date: formatDate(dbEntry.created_at),
        story: dbEntry.story_km || "",
        tags: dbEntry.tags_km
          ? dbEntry.tags_km.split(",").map((t) => t.trim())
          : [],
        contributor: dbEntry.contributor_km || "",
      },
    },
  };
}

// One database lookup per request, shared by the page and its <title> tag.
const loadEntryRows = cache(async (id) => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("entries")
    .select("*")
    .eq("id", id);
  return error ? null : data;
});

// The entry's flight number: its place among the published entries,
// oldest first, as "KH-001". Entries added at the same moment are put in
// a fixed order by id, so each gets its own number. Not yet published: no
// number ("KH-–––").
async function loadFlightNumber(row) {
  if (row.status !== "published") return "KH-–––";
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("entries")
    .select("id")
    .eq("status", "published")
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  const place = error ? -1 : data.findIndex((entry) => entry.id === row.id);
  if (place < 0) return "KH-–––";
  return `KH-${String(place + 1).padStart(3, "0")}`;
}

async function loadCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  try {
    const dbEntries = await loadEntryRows(id);

    if (!dbEntries || dbEntries.length === 0) {
      return {};
    }

    const entry = transformEntry(dbEntries[0]);
    // In Khmer at a "/km" address, falling back to English if empty.
    const language = await serverLanguage();
    const km = language === "km" ? entry.translations.km : {};
    const siteName =
      language === "km" ? collectionText.km.name : collection.name;
    const heading = km.title || entry.title;
    const description = km.description || entry.description;
    const title = `${heading} — ${siteName}`;
    // Shared links show the entry's own photo, or else the site's logo.
    const image = entry.images[0] || "/opengraph-image.jpg";
    return {
      title,
      description,
      alternates: languageAlternates(`/entries/${id}`, language),
      openGraph: {
        type: "article",
        siteName,
        title,
        description,
        images: [{ url: image, alt: heading }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    };
  } catch {
    return {};
  }
}

export default async function EntryPage({ params }) {
  const { id } = await params;

  try {
    // Look up the entry and the signed-in user at the same time.
    const [dbEntries, user] = await Promise.all([
      loadEntryRows(id),
      loadCurrentUser(),
    ]);

    if (!dbEntries || dbEntries.length === 0) {
      notFound();
    }

    const entry = transformEntry(dbEntries[0]);
    entry.flightNumber = await loadFlightNumber(dbEntries[0]);
    const isOwner = Boolean(user) && user.id === dbEntries[0].owner;
    // The reviewer's note on a returned entry, shown to its owner only.
    const ownerNote =
      isOwner && dbEntries[0].status === "returned"
        ? dbEntries[0].review_note
        : null;

    // Laid out as a two-sided boarding pass: the ticket on the front, the
    // story on the back (components/BoardingPass.js).
    return (
      <main className={styles.page}>
        <Header />
        <div className={styles.topRow}>
          <BackLink className={styles.back} />
          {isOwner ? <EntryOwnerActions id={entry.id} /> : null}
        </div>

        {ownerNote ? <EntryReviewNote id={entry.id} note={ownerNote} /> : null}

        <article>
          <BoardingPass entry={entry} />
        </article>

        <nav className={styles.closing} data-reveal>
          <BackLink className={styles.back} />
        </nav>
      </main>
    );
  } catch {
    notFound();
  }
}
