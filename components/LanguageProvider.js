"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { localePath } from "../lib/localePath";
import { uiText } from "../lib/translations";

const STORAGE_KEY = "pochentong-language";

const LanguageContext = createContext(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

// `initialLanguage` is "km" when the page was opened at a "/km" address.
export default function LanguageProvider({ children, initialLanguage }) {
  const [language, setLanguageState] = useState(initialLanguage);
  const pathname = usePathname();

  // A "/km" address means Khmer, and is remembered. Otherwise restore the
  // visitor's saved language after mount (kept out of the initial render so
  // server and first client render match, avoiding a hydration mismatch).
  useEffect(() => {
    try {
      if (initialLanguage === "km") {
        window.localStorage.setItem(STORAGE_KEY, "km");
        return;
      }
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "km") {
        setLanguageState(stored);
      }
    } catch {
      // localStorage unavailable (e.g. private browsing) — keep default.
    }
  }, [initialLanguage]);

  // Keep the address in step with the language on the public pages, without
  // reloading: "/" <-> "/km". The address is read from the browser, since
  // pathname only tells us that it changed.
  useEffect(() => {
    const { pathname: current, search, hash } = window.location;
    const wanted = localePath(current, language);
    const isKhmerUrl = current === "/km" || current.startsWith("/km/");
    if (wanted !== current && (language === "km" || isKhmerUrl)) {
      window.history.replaceState(null, "", wanted + search + hash);
    }
  }, [language, pathname]);

  useEffect(() => {
    document.documentElement.lang = language === "km" ? "km" : "en";
  }, [language]);

  function setLanguage(next) {
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage unavailable — language still updates for this session.
    }
  }

  const value = {
    language,
    setLanguage,
    t: uiText[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
