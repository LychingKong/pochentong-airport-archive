"use client";

import styles from "./BoardingPassStory.module.css";
import { useLanguage } from "./LanguageProvider";

// The story, in the middle of the pass under the passenger details, as a
// "flight log" signed by the contributor. A blank line in the story starts
// a new paragraph; single line breaks are kept (white-space: pre-wrap).
export default function BoardingPassStory({ story, contributor }) {
  const { t } = useLanguage();
  const paragraphs = story.split(/\n\n+/).filter(Boolean);

  return (
    <section className={styles.story} aria-label={t.exhibit.flightLog}>
      <p className={styles.heading}>{t.exhibit.flightLog}</p>
      {/* Scrolls inside the pass; focusable so keyboard users can scroll. */}
      <div className={styles.scroll} tabIndex={0}>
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
    </section>
  );
}
