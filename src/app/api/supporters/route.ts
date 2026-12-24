import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supporterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = supporterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = await createClient();

  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
      },
      { status: 503 }
    );
  }

  const { error } = await supabase.from("supporters").insert({
    name: parsed.data.name,
    phone: parsed.data.phone,
    place: parsed.data.place,
    intent: parsed.data.intent,
  });

  if (error) {
    console.error("[moromor] api supporter insert error:", error.message);
    return NextResponse.json(
      { error: "Unable to save submission." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
