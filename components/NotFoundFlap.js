"use client";

import { Fragment, useState } from "react";

import styles from "./NotFound.module.css";

// One split-flap tile, built like a real one: a top and a bottom half
// on a hinge. When the letter changes, the old letter's top half folds
// down over the hinge, then the new letter's bottom half swings down into
// place. Underneath sit the new top half and the old bottom half, so the
// tile is never empty mid-flip. `size` is "big" (404) or "small" (KH-404).
function Half({ letter, className }) {
  return (
    <span className={`${styles.half} ${className}`}>
      <span className={styles.glyph}>{letter}</span>
    </span>
  );
}

export default function NotFoundFlap({ letter, size = "big" }) {
  // The letter it is flipping from, and a count that restarts the fold.
  const [flip, setFlip] = useState({ from: letter, to: letter, count: 0 });
  if (flip.to !== letter) {
    setFlip({ from: flip.to, to: letter, count: flip.count + 1 });
  }

  return (
    <span className={`${styles.tile} ${styles[size]}`}>
      <Half letter={flip.to} className={styles.top} />
      <Half letter={flip.from} className={styles.bottom} />
      {flip.count > 0 ? (
        <Fragment key={flip.count}>
          <Half
            letter={flip.from}
            className={`${styles.top} ${styles.foldTop}`}
          />
          <Half
            letter={flip.to}
            className={`${styles.bottom} ${styles.foldBottom}`}
          />
        </Fragment>
      ) : null}
      <span className={styles.hinge} />
    </span>
  );
}
