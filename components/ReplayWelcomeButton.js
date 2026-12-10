"use client";

import { WELCOME_REPLAY_EVENT } from "../lib/useWelcomeFlow";
import { useLanguage } from "./LanguageProvider";
import styles from "./ReplayWelcomeButton.module.css";

// Shows the welcome (plane takeoff) screen again. The screen listens for
// the event in lib/useWelcomeFlow.js. Look and animation: the CSS module.
export default function ReplayWelcomeButton() {
  const { t } = useLanguage();

  function replay() {
    window.dispatchEvent(new Event(WELCOME_REPLAY_EVENT));
  }

  return (
    <button type="button" onClick={replay} className={styles.button}>
      <svg
        className={styles.icon}
        width="16"
        height="16"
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
      {t.welcomeReplay}
    </button>
  );
}
