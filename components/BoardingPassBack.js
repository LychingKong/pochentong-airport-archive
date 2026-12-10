"use client";

import { getLocalizedEntryField } from "../lib/translations";
import styles from "./BoardingPassFlip.module.css";
import BoardingPassTurn from "./BoardingPassTurn";
import { useLanguage } from "./LanguageProvider";

// The back of the boarding pass: the story, printed as a "flight log" and
// signed by the contributor. It is exactly as tall as the front, so a long
// story scrolls inside the sheet. A blank line in the story starts a new
// paragraph; single line breaks are kept (white-space: pre-wrap).
export default function BoardingPassBack({ entry, story, onTurn, focusRef }) {
  const { language, t } = useLanguage();
  const title =
    getLocalizedEntryField(entry, "title", language) || t.untitledEntry;
  const contributor = getLocalizedEntryField(entry, "contributor", language);
  const code = String(entry.id).slice(0, 4).toUpperCase();
  const paragraphs = story.split(/\n\n+/).filter(Boolean);

  return (
    <section className={styles.sheet} aria-label={t.exhibit.flightLog}>
      <header className={styles.band}>
        <span className={styles.bandTitle}>{t.exhibit.flightLog}</span>
        <span className={styles.bandCode}>PNH · {code}</span>
      </header>

      {/* Focusable so keyboard users can scroll a long story. */}
      <div className={styles.note} ref={focusRef} tabIndex={0}>
        <h2 className={styles.title}>{title}</h2>
        {paragraphs.map((paragraph, index) => (
          <p
            className={index === 0 ? styles.lead : styles.paragraph}
            key={index}
          >
            {paragraph}
          </p>
        ))}
        {contributor ? (
          // In English the "subtitle" class (theme.css) makes this handwritten.
          <p className={`subtitle ${styles.signature}`}>— {contributor}</p>
        ) : null}
      </div>

      <footer className={styles.foot}>
        <BoardingPassTurn label={t.exhibit.turnBack} onClick={onTurn} />
      </footer>
    </section>
  );
}
