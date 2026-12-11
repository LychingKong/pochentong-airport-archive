import { headers } from "next/headers";

// Server only: "km" for a "/km/..." address (set by middleware.js).
export async function serverLanguage() {
  return (await headers()).get("x-language") === "km" ? "km" : "en";
}
