"use client";

import styles from "./BoardingPass.module.css";
import { useLanguage } from "./LanguageProvider";
import PlaneIcon from "./PlaneIcon";

// The printed part of the pass above the title: the route (PNH to Memory,
// with a plane on a dashed line) and the ticket details in a dashed box.
// `details` is a list of [label, value] pairs, empty ones already left out.
export default function BoardingPassRoute({ details }) {
  const { t } = useLanguage();

  return (
    <>
      <div className={styles.route}>
        <span className={styles.label}>{t.exhibit.from}</span>
        <span aria-hidden="true" />
        <span className={`${styles.label} ${styles.toLabel}`}>
          {t.exhibit.to}
        </span>

        <span className={styles.code}>PNH</span>
        <span className={styles.routeLine} aria-hidden="true">
          <span className={styles.routeDot} />
          <PlaneIcon className={styles.routePlane} />
          <span className={styles.routeDot} />
        </span>
        <span className={styles.destination}>{t.exhibit.destination}</span>
      </div>

      <dl className={styles.details}>
        {details.map(([label, value]) => (
          <div key={label} className={styles.detail}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.detailValue}>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
