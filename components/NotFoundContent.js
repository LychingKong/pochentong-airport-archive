"use client";

import Link from "next/link";

import { localePath } from "../lib/localePath";
import { useLanguage } from "./LanguageProvider";
import styles from "./NotFound.module.css";
import NotFoundFlipBoard from "./NotFoundFlipBoard";

// The 404 page's body: the split-flap departures board (NotFoundFlipBoard),
// then the kicker, title, short text and a "Back to archive" button.
export default function NotFoundContent() {
  const { language, t } = useLanguage();
  const { kicker, title, text, cta } = t.notFound;

  return (
    <section className={styles.layout}>
      <div className={styles.art}>
        <NotFoundFlipBoard />
      </div>

      <div className={styles.copy}>
        <p className={styles.kicker}>{kicker}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.text}>{text}</p>
        <Link
          href={localePath("/", language)}
          className={styles.cta}
          data-direction="back"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M3 11.5 12 4l9 7.5M5.5 9.5V20h5v-6h3v6h5V9.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {cta}
        </Link>
      </div>
    </section>
  );
}
