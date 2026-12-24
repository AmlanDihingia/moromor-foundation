"use server";

import { createClient } from "@/lib/supabase/server";
import { supporterSchema } from "@/lib/validation";

export type JoinFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "phone" | "place" | "intent", string>>;
};

export async function submitSupporterAction(
  _prevState: JoinFormState,
  formData: FormData
): Promise<JoinFormState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    place: String(formData.get("place") ?? ""),
    intent: String(formData.get("intent") ?? "member"),
  };

  const parsed = supporterSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: JoinFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<
        JoinFormState["fieldErrors"]
      >;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const supabase = await createClient();

  if (!supabase) {
    return {
      status: "error",
      message:
        "Supabase isn't connected yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local and run supabase/schema.sql to save submissions.",
    };
  }

  const { error } = await supabase.from("supporters").insert({
    name: parsed.data.name,
    phone: parsed.data.phone,
    place: parsed.data.place,
    intent: parsed.data.intent,
  });

  if (error) {
    console.error("[moromor] supporter insert error:", error.message);
    return {
      status: "error",
      message:
        "We couldn't save your response right now. Please try again in a moment.",
    };
  }

  return {
    status: "success",
    message: `Thank you, ${parsed.data.name}! You're counted in — we'll reach out on ${parsed.data.phone} soon.`,
  };
}
