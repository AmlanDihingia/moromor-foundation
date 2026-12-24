"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  submitSupporterAction,
  type JoinFormState,
} from "@/app/actions";
import {
  SUPPORTER_INTENT_OPTIONS,
  type SupporterIntent,
} from "@/lib/supabase/types";

const INITIAL_JOIN_FORM_STATE: JoinFormState = {
  status: "idle",
  message: "",
};

type JoinFormProps = {
  supabaseConnected: boolean;
  initialIntent?: SupporterIntent;
};

export function JoinForm({
  supabaseConnected,
  initialIntent = "member",
}: JoinFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitSupporterAction,
    INITIAL_JOIN_FORM_STATE
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [intent, setIntent] = useState<SupporterIntent>(initialIntent);

  useEffect(() => {
    setIntent(initialIntent);
  }, [initialIntent]);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      setIntent("member");
    }
  }, [state.status]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="box-border flex flex-[1_1_440px] flex-col gap-4 rounded-[24px] bg-white p-8 text-[#2A1A17]"
      noValidate
    >
      <label className="flex flex-col gap-1.5 text-[15px] font-semibold">
        Your name
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="e.g. Ananya Das"
          aria-invalid={Boolean(state.fieldErrors?.name)}
          className="box-border min-h-12 rounded-[12px] border border-[#C9BFB3] px-[14px] py-3 font-normal text-[#2A1A17] placeholder:text-[#9A8B84]"
        />
        {state.fieldErrors?.name ? (
          <span className="text-[13px] font-normal text-[#B3262F]">
            {state.fieldErrors.name}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5 text-[15px] font-semibold">
        Phone or WhatsApp
        <input
          type="tel"
          name="phone"
          required
          autoComplete="tel"
          placeholder="e.g. +91 98765 43210"
          aria-invalid={Boolean(state.fieldErrors?.phone)}
          className="box-border min-h-12 rounded-[12px] border border-[#C9BFB3] px-[14px] py-3 font-normal text-[#2A1A17] placeholder:text-[#9A8B84]"
        />
        {state.fieldErrors?.phone ? (
          <span className="text-[13px] font-normal text-[#B3262F]">
            {state.fieldErrors.phone}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5 text-[15px] font-semibold">
        District or city
        <input
          type="text"
          name="place"
          required
          autoComplete="address-level2"
          placeholder="e.g. Guwahati"
          aria-invalid={Boolean(state.fieldErrors?.place)}
          className="box-border min-h-12 rounded-[12px] border border-[#C9BFB3] px-[14px] py-3 font-normal text-[#2A1A17] placeholder:text-[#9A8B84]"
        />
        {state.fieldErrors?.place ? (
          <span className="text-[13px] font-normal text-[#B3262F]">
            {state.fieldErrors.place}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5 text-[15px] font-semibold">
        I want to
        <select
          name="intent"
          value={intent}
          onChange={(event) => setIntent(event.target.value as SupporterIntent)}
          className="box-border min-h-12 rounded-[12px] border border-[#C9BFB3] bg-white px-[14px] py-3 font-normal text-[#2A1A17]"
        >
          {SUPPORTER_INTENT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {state.fieldErrors?.intent ? (
          <span className="text-[13px] font-normal text-[#B3262F]">
            {state.fieldErrors.intent}
          </span>
        ) : null}
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="btn-red mt-2 min-h-[52px] cursor-pointer rounded-full border-0 px-6 py-[14px] text-[17px] font-semibold disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? "Saving..." : "Count me in"}
      </button>

      {state.status === "success" ? (
        <p
          role="status"
          className="m-0 rounded-[12px] bg-[#D5EBE7] px-4 py-3 text-[15px] font-medium text-[#1D6B66]"
        >
          {state.message}
        </p>
      ) : null}

      {state.status === "error" ? (
        <p
          role="alert"
          className="m-0 rounded-[12px] bg-[#F7DAD3] px-4 py-3 text-[14px] font-medium text-[#8E1C24]"
        >
          {state.message}
        </p>
      ) : null}

      {!supabaseConnected && state.status === "idle" ? (
        <p className="m-0 text-[13px] leading-snug text-[#6B5650]">
          Connect Supabase in <code>.env.local</code> and run{" "}
          <code>supabase/schema.sql</code> to start saving submissions.
        </p>
      ) : null}
    </form>
  );
}
