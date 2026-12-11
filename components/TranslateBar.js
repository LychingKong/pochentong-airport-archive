"use client";

import { useLanguage } from "./LanguageProvider";
import styles from "./TranslateBar.module.css";
import TranslateStatus from "./TranslateStatus";

// The box at the top of the contribute form: "write in one language, then
// translate", with a button for each direction and a message about what
// happened (TranslateStatus). The logic is in lib/useMachineTranslate.js.
export default function TranslateBar({ translator, disabled }) {
  const { t } = useLanguage();
  const copy = t.translate;
  const { translate, busy, status } = translator;

  return (
    <div className={styles.bar}>
      <p className={styles.hint}>
        <svg
          className={styles.icon}
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 5h8M8 3v2M10 5c-.6 3.4-2.6 6-5.5 7.5M6 8.5c1 1.6 2.4 2.9 4 3.6M13 21l4-9 4 9M14.4 18h5.2" />
        </svg>
        {copy.hint}
      </p>
      <div className={styles.buttons}>
        {[
          ["km", copy.toKm],
          ["en", copy.toEn],
        ].map(([to, label]) => (
          <button
            key={to}
            type="button"
            className={styles.button}
            onClick={() => translate(to)}
            disabled={disabled || Boolean(busy)}
            aria-busy={busy === to}
          >
            {busy === to ? copy.working : label}
          </button>
        ))}
      </div>
      <TranslateStatus busy={busy} status={status} />
    </div>
  );
}
