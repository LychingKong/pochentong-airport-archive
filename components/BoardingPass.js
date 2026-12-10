"use client";

import { useRef, useState } from "react";

import { getLocalizedEntryField } from "../lib/translations";
import BoardingPassBack from "./BoardingPassBack";
import styles from "./BoardingPassFlip.module.css";
import BoardingPassFront from "./BoardingPassFront";
import { useLanguage } from "./LanguageProvider";

// The entry as a two-sided boarding pass: the ticket on the front, the
// story on the back. "Read the story" turns the card over (a 3D flip; a
// plain swap with reduced motion). The hidden side is inert, so it can't
// be tabbed into or read aloud, and focus moves to the side in view.
// With no story the description goes on the back; with neither, the pass
// has no back.
export default function BoardingPass({ entry }) {
  const { language } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const flipper = useRef(null);
  const frontFocus = useRef(null);
  const backFocus = useRef(null);
  const story =
    getLocalizedEntryField(entry, "story", language) ||
    getLocalizedEntryField(entry, "description", language);

  function turn(toBack) {
    setFlipped(toBack);
    // Next frame: the side turning into view is no longer inert by then.
    // No focus ring for mouse users (it appears once they press Tab).
    requestAnimationFrame(() =>
      (toBack ? backFocus : frontFocus).current?.focus({
        preventScroll: true,
        focusVisible: false,
      }),
    );
    // If the card's top is off screen (button pressed at the bottom of a
    // tall pass), bring it back in view, below the floating header.
    const top = flipper.current.getBoundingClientRect().top;
    if (top < 0) window.scrollBy({ top: top - 100, behavior: "smooth" });
  }

  return (
    <div ref={flipper} className={styles.flipper} data-reveal>
      <div className={`${styles.card} ${flipped ? styles.flipped : ""}`}>
        <div className={styles.faceFront} inert={flipped}>
          <BoardingPassFront
            entry={entry}
            onTurn={story ? () => turn(true) : null}
            turnRef={frontFocus}
          />
        </div>
        {story ? (
          <div className={styles.faceBack} inert={!flipped}>
            <BoardingPassBack
              entry={entry}
              story={story}
              onTurn={() => turn(false)}
              focusRef={backFocus}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
