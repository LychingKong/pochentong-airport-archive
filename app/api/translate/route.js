import { NextResponse } from "next/server";

import { fail } from "@/lib/entryServer";
import { fieldUsage, TRANSLATABLE_FIELDS } from "@/lib/entryValidation";
import { createClient } from "@/lib/supabase/server";
import { translateFields } from "@/lib/translateEntry";

// A long story can take a while to translate.
export const maxDuration = 60;

// POST { from: "en" | "km", fields: { title, description, ... } }
// -> { fields: { same names, translated into the other language } }
// Signed-in contributors only, so strangers can't use up the free quota. Only
// the known fields are sent, each within the form's own length limits.
export async function POST(request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return fail("notSignedIn", 401);

  let body;
  try {
    body = await request.json();
  } catch {
    return fail("badRequest", 400);
  }

  const from = body?.from;
  const to = { en: "km", km: "en" }[from];
  if (!to) return fail("badRequest", 400);

  const fields = {};
  for (const name of TRANSLATABLE_FIELDS) {
    const raw = body.fields?.[name];
    const text = typeof raw === "string" ? raw.trim() : "";
    if (!text) continue;
    // The limits of the field this text was written in.
    const { used, max } = fieldUsage(from === "km" ? `${name}_km` : name, text);
    if (used > max) return fail("tooLong", 400);
    fields[name] = text;
  }
  if (Object.keys(fields).length === 0) return fail("nothingToTranslate", 400);

  try {
    const result = await translateFields(fields, from, to);
    if (result.error === "quota") return fail("quota", 429);
    if (result.error) return fail("translateFailed", 502);
    return NextResponse.json({ fields: result.values });
  } catch (err) {
    console.error("Translation failed:", err);
    return fail("translateFailed", 502);
  }
}
