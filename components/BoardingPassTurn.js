"use client";

import styles from "./BoardingPassFlip.module.css";

// The navy "turn the pass over" button, on both sides of the pass. The
// arrow spins half a turn on hover.
export default function BoardingPassTurn({ ref, label, onClick }) {
  return (
    <button ref={ref} type="button" className={styles.turn} onClick={onClick}>
      <svg
        className={styles.turnIcon}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
      </svg>
      {label}
    </button>
  );
}
