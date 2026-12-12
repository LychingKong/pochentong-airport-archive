"use client";

import { useEffect, useState } from "react";

// Split-flap digits, like an airport departures board: every digit from
// 1 to 9 counts up in order (1, 2, 3, 4…) at the same time and stops on
// its own number in `text`. 0 and anything that isn't a digit (letters,
// "-") stay put and show straight away. With reduced motion `text` shows
// straight away.
// FLIP_MS must stay longer than the fold in NotFound.module.css (120ms).
const DRUM = "123456789";
const FLIP_MS = 150;

// What a character shows at flip number `step`.
function digitAt(char, step) {
  const stop = DRUM.indexOf(char);
  if (stop === -1) return char;
  if (step === 0) return " ";
  return DRUM[Math.min(step - 1, stop)];
}

export function useSplitFlap(text) {
  const [shown, setShown] = useState(() =>
    [...text].map((char) => digitAt(char, 0)),
  );

  useEffect(() => {
    const target = [...text];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      return;
    }
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      const next = target.map((char) => digitAt(char, step));
      setShown(next);
      if (next.join("") === text) clearInterval(timer);
    }, FLIP_MS);
    return () => clearInterval(timer);
  }, [text]);

  return shown;
}
