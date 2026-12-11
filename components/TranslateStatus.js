"use client";

import { useLanguage } from "./LanguageProvider";
import styles from "./TranslateBar.module.css";

// How each message looks: orange = something for the contributor to do,
// red = something went wrong, otherwise plain.
const TONES = {
  empty: "notice",
  wrongButton: "notice",
  alreadyFilled: "notice",
  failed: "failed",
  quota: "failed",
  signedOut: "failed",
};

// The message under the Translate buttons: what is happening, what was
// done, or why nothing could be translated and what to do about it.
export default function TranslateStatus({ busy, status }) {
  const { t } = useLanguage();
  const copy = t.translate;
  let message = "";
  let tone = "";

  if (busy) {
    message = copy.wait;
  } else if (status) {
    const names = { en: t.langEnglish, km: t.langKhmer };
    const from = status.to === "km" ? "en" : "km";
    // For "wrong button": the label of the button they want instead.
    const other = status.to === "km" ? copy.toEn : copy.toKm;
    message = copy[status.type]
      .replaceAll("{n}", status.count)
      .replaceAll("{from}", names[from])
      .replaceAll("{to}", names[status.to])
      .replaceAll("{button}", other);
    tone = TONES[status.type];
  }

  return (
    <p className={`${styles.status} ${styles[tone] ?? ""}`} role="status">
      {message}
    </p>
  );
}
