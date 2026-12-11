"use client";

import styles from "../app/page.module.css";
import collection from "../collection.config.js";
import { collectionText } from "../lib/translations";
import ArchiveCredits from "./ArchiveCredits";
import ArchiveGrid from "./ArchiveGrid";
import Header from "./Header";
import HomeHero from "./HomeHero";
import { useLanguage } from "./LanguageProvider";
import PlaneIcon from "./PlaneIcon";

// The homepage layout, in the chosen language. app/page.js loads the
// entries on the server and passes them in.
export default function HomeContent({ entries }) {
  const { language, t } = useLanguage();
  const localizedCollection =
    language === "km" ? { ...collection, ...collectionText.km } : collection;

  return (
    <main className={styles.page}>
      <Header />

      <HomeHero collection={localizedCollection} entries={entries} />

      <ArchiveCredits
        curator={localizedCollection.curator}
        source={localizedCollection.source}
      />

      {/* id="collection" is where the hero's orange arrow scrolls to. */}
      <div id="collection" className={styles.collection}>
        <ArchiveGrid entries={entries} />
      </div>

      <footer className={styles.footer} data-reveal>
        <span className={styles.footerMark} aria-hidden="true">
          <PlaneIcon className={styles.footerIcon} />
        </span>
        <p className={styles.footerText}>{t.footer}</p>
      </footer>
    </main>
  );
}
