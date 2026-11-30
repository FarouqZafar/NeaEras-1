"use client";

import { useState, type FormEvent } from "react";

export default function FooterSubscribe({
  placeholder,
  buttonLabel,
  subscribedLabel,
}: {
  placeholder: string;
  buttonLabel: string;
  subscribedLabel: string;
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mt-6 flex max-w-[340px] items-center rounded-full bg-[#EFEFEF] p-1.5 pl-5 transition-shadow focus-within:ring-1 focus-within:ring-black/20"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (submitted) setSubmitted(false);
        }}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full min-w-0 bg-transparent text-[13px] text-[#111111] placeholder:text-[#9A9A9A] focus:outline-none"
      />
      <button
        type="submit"
        className="ml-2 shrink-0 rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-normal text-white transition-opacity hover:opacity-85"
      >
        {submitted ? `${subscribedLabel} ✓` : buttonLabel}
      </button>
    </form>
  );
}
