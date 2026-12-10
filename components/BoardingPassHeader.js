"use client";

import collection from "../collection.config.js";
import { collectionText } from "../lib/translations";
import styles from "./BoardingPass.module.css";
import { useLanguage } from "./LanguageProvider";
import PlaneIcon from "./PlaneIcon";

// The navy strip across the top of the entry's boarding pass, in the same
// style as the /review pass (ReviewPassHeader): a round PNH badge and the
// archive's name on the left, "Boarding Pass" on the right.
export default function BoardingPassHeader() {
  const { language, t } = useLanguage();
  const name = language === "km" ? collectionText.km.name : collection.name;

  return (
    <header className={styles.band}>
      <span className={styles.brand}>
        <span className={styles.badge} aria-hidden="true">
          <PlaneIcon className={styles.badgePlane} />
          <span className={styles.badgeCode}>PNH</span>
        </span>
        <span className={styles.brandName}>{name}</span>
      </span>
      <span className={styles.passTitle}>{t.exhibit.boardingPass}</span>
    </header>
  );
}
