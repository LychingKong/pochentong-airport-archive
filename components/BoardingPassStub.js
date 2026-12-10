"use client";

import styles from "./BoardingPass.module.css";
import { useLanguage } from "./LanguageProvider";

// The tear-off stub of the entry's boarding pass, behind the dashed
// perforation: the flight code, the date, an orange ARCHIVED rubber stamp
// and a barcode with the ticket number. The stamp and barcode are
// decoration, like on the /review pass (ReviewPassStub).
export default function BoardingPassStub({ code, date }) {
  const { t } = useLanguage();

  return (
    <aside className={styles.stub}>
      <div className={styles.stubFields}>
        <span className={styles.stubField}>
          <span className={styles.label}>{t.exhibit.flight}</span>
          <span className={styles.gate}>{code}</span>
        </span>
        {date ? (
          <span className={styles.stubField}>
            <span className={styles.label}>{t.exhibit.date}</span>
            <span className={styles.stubValue}>{date}</span>
          </span>
        ) : null}
      </div>

      <div className={styles.stamp}>
        <span className={styles.stampText}>{t.exhibit.stamp}</span>
      </div>

      <div className={styles.ticketCode} aria-hidden="true">
        <span className={styles.barcode} />
        <span className={styles.ticketNumber}>PNH · {code}</span>
      </div>
    </aside>
  );
}
