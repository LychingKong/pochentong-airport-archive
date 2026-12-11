// Server only (used by app/api/translate/route.js): translates a
// contributor's fields between English and Khmer with MyMemory, a free
// service that needs no account or key. Limits: about 5,000 characters a
// day, or 50,000 if the optional MYMEMORY_EMAIL environment variable is set
// (.env.local and Vercel).

const ENDPOINT = "https://api.mymemory.translated.net/get";
// MyMemory rejects text over 500 bytes. A Khmer character is 3 bytes.
const MAX_BYTES = 480;
const AT_ONCE = 4; // requests sent at the same time

const bytes = (text) => new TextEncoder().encode(text).length;

// Cuts one line into pieces that fit MAX_BYTES: at sentence ends where
// possible, between words when a single sentence is too long.
// (Intl.Segmenter finds Khmer words, which have no spaces between them.)
function chunk(line, locale) {
  const segments = (text, granularity) =>
    [...new Intl.Segmenter(locale, { granularity }).segment(text)].map(
      (part) => part.segment,
    );
  const parts = segments(line, "sentence").flatMap((sentence) =>
    bytes(sentence) > MAX_BYTES ? segments(sentence, "word") : [sentence],
  );
  const chunks = [""];
  for (const part of parts) {
    const joined = chunks.at(-1) + part;
    if (bytes(joined) <= MAX_BYTES) chunks[chunks.length - 1] = joined;
    else chunks.push(part);
  }
  return chunks.map((text) => text.trim()).filter(Boolean);
}

// MyMemory sometimes returns characters as HTML codes, like &#39; for '.
function decode(text) {
  const named = { quot: '"', amp: "&", lt: "<", gt: ">", apos: "'" };
  return text.replace(/&(#\d+|quot|amp|lt|gt|apos);/g, (_, code) =>
    code[0] === "#" ? String.fromCodePoint(code.slice(1)) : named[code],
  );
}

async function translateChunk(text, from, to) {
  const query = new URLSearchParams({ q: text, langpair: `${from}|${to}` });
  const email = process.env.MYMEMORY_EMAIL;
  if (email) query.set("de", email);

  const response = await fetch(`${ENDPOINT}?${query}`);
  const result = await response.json();
  const translated = result.responseData?.translatedText;
  // When the day's quota is used up, a warning arrives in place of the
  // translation. It must never end up in the contributor's story.
  const quota =
    Number(result.responseStatus) === 429 ||
    result.quotaFinished ||
    translated?.startsWith("MYMEMORY WARNING");
  if (
    quota ||
    !response.ok ||
    Number(result.responseStatus) !== 200 ||
    !translated
  ) {
    const error = new Error(
      `MyMemory: ${result.responseDetails || response.status}`,
    );
    error.quota = Boolean(quota);
    throw error;
  }
  return decode(translated);
}

// `fields` holds non-empty text keyed by field name (title, story, ...).
// Returns { values } with the same keys translated, or { error }.
export async function translateFields(fields, from, to) {
  // Each field becomes a list of "lines", each a list of chunks to send.
  // Tags are translated one by one; other text keeps its line breaks.
  const plan = Object.entries(fields).map(([name, text]) => {
    const isTags = name === "tags";
    const parts = isTags ? text.split(",") : text.split(/(\n\s*)/);
    // In the story, odd positions are the line breaks: kept as they are.
    const lines = parts.map((part, i) =>
      !isTags && i % 2 ? part : chunk(part, from),
    );
    return { name, isTags, lines };
  });

  const queue = [
    ...new Set(plan.flatMap(({ lines }) => lines.filter(Array.isArray).flat())),
  ];
  const done = new Map();
  try {
    for (let i = 0; i < queue.length; i += AT_ONCE) {
      await Promise.all(
        queue.slice(i, i + AT_ONCE).map(async (text) => {
          done.set(text, await translateChunk(text, from, to));
        }),
      );
    }
  } catch (err) {
    console.error(err.message);
    return { error: err.quota ? "quota" : "requestFailed" };
  }

  const values = {};
  for (const { name, isTags, lines } of plan) {
    const translated = lines.map((line) =>
      Array.isArray(line) ? line.map((c) => done.get(c)).join(" ") : line,
    );
    values[name] = isTags
      ? translated.filter(Boolean).join(", ")
      : translated.join("");
  }
  return { values };
}
