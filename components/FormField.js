"use client";

import { useState } from "react";

import { fieldUsage, limitFieldInput } from "../lib/entryValidation";
import { fieldPlaceholders, formatFieldError } from "../lib/translations";
import styles from "./ContributeForm.module.css";
import { useLanguage } from "./LanguageProvider";
import translateStyles from "./TranslateBar.module.css";

// `machine`: the text was filled by machine translation and not yet
// edited, so a badge asks the contributor to check it.
export default function FormField({
  name,
  section,
  value,
  onChange,
  error,
  rows,
  disabled,
  machine,
}) {
  const { t } = useLanguage();
  const isKhmer = name.endsWith("_km");
  const { used, max, unit } = fieldUsage(name, value);
  const errorId = `${name}-error`;
  const [limitNote, setLimitNote] = useState("");

  function handleChange(raw) {
    const result = limitFieldInput(name, value, raw);
    setLimitNote(
      result.limit
        ? t.limitReached[result.limit].replace("{max}", result.max)
        : "",
    );
    onChange(name, result.value);
  }

  const inputProps = {
    id: name,
    name,
    value,
    onChange: (e) => handleChange(e.target.value),
    onBlur: () => setLimitNote(""),
    placeholder: fieldPlaceholders[name],
    className: styles.input,
    lang: isKhmer ? "km" : "en",
    disabled,
    // Screen readers hear the section title plus the language, e.g. "Title, Khmer".
    "aria-labelledby": `${section}-heading ${name}-label`,
    "aria-describedby": error
      ? `${section}-hint ${errorId}`
      : `${section}-hint`,
    "aria-invalid": error ? "true" : "false",
  };

  return (
    <div className={styles.field}>
      <div className={styles.fieldTop}>
        <label id={`${name}-label`} htmlFor={name} className={styles.label}>
          {isKhmer ? t.langKhmer : t.langEnglish}
        </label>
        {/* The counter shows once something is typed, to keep the form calm. */}
        {used > 0 ? (
          <span
            className={used > max ? styles.counterOver : styles.counter}
            aria-hidden="true"
          >
            {used.toLocaleString("en")} / {max.toLocaleString("en")}{" "}
            {t.counterUnits[unit]}
          </span>
        ) : null}
      </div>
      {rows ? (
        <textarea {...inputProps} rows={rows} />
      ) : (
        <input {...inputProps} type="text" />
      )}
      {machine && value ? (
        <span className={translateStyles.badge}>{t.translate.badge}</span>
      ) : null}
      {limitNote ? (
        <p className={styles.limitNote} role="status">
          {limitNote}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles.error}>
          {formatFieldError(t, error)}
        </p>
      ) : null}
    </div>
  );
}
