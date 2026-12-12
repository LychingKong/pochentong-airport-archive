"use client";

import { useSplitFlap } from "../lib/useSplitFlap";
import { useLanguage } from "./LanguageProvider";
import styles from "./NotFound.module.css";
import NotFoundFlap from "./NotFoundFlap";

// The 404 page's picture: an airport departures board. Three big
// split-flap tiles rattle and land on "404" (lib/useSplitFlap.js); under
// them, flight KH-404 to "This page", blinking CANCELLED. Decorative: the
// page's heading says the same thing in words.
export default function NotFoundFlipBoard() {
  const { t } = useLanguage();
  const { board, flight, destination, status, thisPage, cancelled } =
    t.notFound;
  const big = useSplitFlap("404");
  const code = useSplitFlap("KH-404");

  return (
    <div className={styles.board} aria-hidden="true">
      <div className={styles.boardHead}>
        <span className={styles.boardTitle}>
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              fill="currentColor"
              d="M2.5 19h19v2h-19zm19.57-9.36c-.21-.8-1.04-1.28-1.84-1.06L14.92 10l-6.9-6.43-1.93.51 4.14 7.17-4.97 1.33-1.97-1.54-1.45.39 2.59 4.49s7.12-1.9 16.57-4.43c.81-.23 1.28-1.05 1.07-1.85z"
            />
          </svg>
          {board}
        </span>
        <span className={styles.boardAirport}>PNH</span>
      </div>

      <div className={styles.bigRow}>
        {big.map((letter, index) => (
          <NotFoundFlap key={index} letter={letter} />
        ))}
      </div>

      <div className={styles.flightRow}>
        <span className={styles.cell}>
          <span className={styles.cellLabel}>{flight}</span>
          <span className={styles.smallTiles}>
            {code.map((letter, index) => (
              <NotFoundFlap key={index} letter={letter} size="small" />
            ))}
          </span>
        </span>
        <span className={styles.cell}>
          <span className={styles.cellLabel}>{destination}</span>
          <span className={styles.cellValue}>{thisPage}</span>
        </span>
        <span className={styles.cell}>
          <span className={styles.cellLabel}>{status}</span>
          <span className={styles.cancelled}>
            <span className={styles.dot} />
            {cancelled}
          </span>
        </span>
      </div>
    </div>
  );
}
