"use client";

import styles from "./BoardingPass.module.css";
import EntryGallery from "./EntryGallery";
import { useLanguage } from "./LanguageProvider";

// The pass's left column: the photo, and under it the title (with an
// orange swoosh under its last word), the short description and the tags.
export default function BoardingPassSide({ images, title, description, tags }) {
  const { t } = useLanguage();
  // The swoosh goes under the last word (the whole title when it has no
  // spaces, as Khmer titles often don't).
  const shown = title || t.untitledEntry;
  const cut = shown.lastIndexOf(" ");

  return (
    <div className={styles.side}>
      <div className={styles.photo}>
        <EntryGallery images={images} title={title} />
      </div>

      <h1 className={styles.title}>
        {cut > 0 ? `${shown.slice(0, cut)} ` : null}
        <span className={styles.highlight}>{shown.slice(cut + 1)}</span>
      </h1>
      {description ? <p className={styles.explain}>{description}</p> : null}
      {tags && tags.length > 0 ? (
        <ul className={styles.tags}>
          {tags.map((tag, index) => (
            <li className={styles.tag} key={index}>
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
