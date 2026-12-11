// Khmer pages have their own addresses so search engines can find them:
// "/" and "/entries/<id>" in English, "/km" and "/km/entries/<id>" in
// Khmer. Only these public pages have two addresses.

const PUBLIC_PAGE = /^\/$|^\/entries\/[^/]+$/;

// "/km/entries/1" -> "/entries/1", "/km" -> "/"
export function stripLocale(path) {
  return path.replace(/^\/km(?=\/|$)/, "") || "/";
}

// The address of a page in a language. Other pages are returned unchanged.
export function localePath(path, language) {
  const plain = stripLocale(path);
  if (language !== "km" || !PUBLIC_PAGE.test(plain)) return plain;
  return plain === "/" ? "/km" : `/km${plain}`;
}

// For a page's metadata: its own address, and where each language lives.
export function languageAlternates(path, language) {
  const english = localePath(path, "en");
  return {
    canonical: localePath(path, language),
    languages: {
      en: english,
      km: localePath(path, "km"),
      "x-default": english,
    },
  };
}
