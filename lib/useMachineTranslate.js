import { useState } from "react";

import { TRANSLATABLE_FIELDS } from "./entryValidation";

const khmer = (name) => `${name}_km`;

// Machine translation for the contribute form. translate("km") sends the
// English fields to /api/translate and puts the Khmer results into the
// Khmer fields; translate("en") does the reverse. Only fields that are
// still EMPTY on the other side are filled, so it never overwrites what
// the contributor wrote. Filled fields are remembered ("marked") so the
// form can ask the contributor to check them; editing one unmarks it.
export function useMachineTranslate(values, fill) {
  const [busy, setBusy] = useState(null); // the language being filled
  const [status, setStatus] = useState(null); // { type, to, count }
  const [marked, setMarked] = useState(() => new Set());

  async function translate(to) {
    const from = to === "km" ? "en" : "km";
    const source = (name) => (from === "km" ? khmer(name) : name);
    const target = (name) => (to === "km" ? khmer(name) : name);

    const fields = {};
    for (const name of TRANSLATABLE_FIELDS) {
      if (values[source(name)].trim() && !values[target(name)].trim())
        fields[name] = values[source(name)];
    }
    // Nothing to send: say why, so the button never seems to do nothing.
    if (Object.keys(fields).length === 0) {
      const written = (side) =>
        TRANSLATABLE_FIELDS.some((name) => values[side(name)].trim());
      const type = written(source)
        ? "alreadyFilled"
        : written(target)
          ? "wrongButton"
          : "empty";
      setStatus({ type, to });
      return;
    }

    setBusy(to);
    setStatus(null);
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, fields }),
      });
      const result = await response.json();
      if (!response.ok) {
        const type =
          result.error === "quota"
            ? "quota"
            : response.status === 401
              ? "signedOut"
              : "failed";
        setStatus({ type, to });
        return;
      }
      const filled = Object.keys(fields).filter(
        (name) => typeof result.fields?.[name] === "string",
      );
      for (const name of filled) fill(target(name), result.fields[name]);
      setMarked((prev) => new Set([...prev, ...filled.map(target)]));
      setStatus({ type: "done", to, count: filled.length });
    } catch (err) {
      console.error("Translation request failed:", err);
      setStatus({ type: "failed", to });
    } finally {
      setBusy(null);
    }
  }

  function unmark(name) {
    setMarked((prev) => {
      if (!prev.has(name)) return prev;
      const next = new Set(prev);
      next.delete(name);
      return next;
    });
  }

  return { translate, busy, status, marked, unmark };
}
