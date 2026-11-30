"use client";

import { useState } from "react";
import type { Dict } from "@/i18n";

type Status = "idle" | "sending" | "sent" | "error";

const budgets = ["< 5k€", "5–15k€", "15–50k€", "50k€+"];

export default function ContactForm({ t }: { t: Dict["form"] }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    const subject = `${t.subject} ${fd.get("name") ?? "site"}`;
    const body = [
      `${t.name}: ${fd.get("name")}`,
      `${t.email}: ${fd.get("email")}`,
      `${t.scope}: ${fd.get("scope") ?? "-"}`,
      `${t.budget}: ${fd.get("budget") ?? "-"}`,
      "",
      `${fd.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:hello@neaeras.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label={t.name} name="name" required placeholder={t.namePlaceholder} />
        <Field
          label={t.email}
          name="email"
          type="email"
          required
          placeholder={t.emailPlaceholder}
        />
      </div>

      <Radios label={t.scope} name="scope" options={t.scopes} />
      <Radios label={t.budget} name="budget" options={budgets} />

      <div className="space-y-2.5">
        <label htmlFor="message" className="block text-[13px] font-medium text-[#555555]">
          {t.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder={t.messagePlaceholder}
          className="w-full resize-none rounded-[8px] border border-black/[0.09] bg-white px-4 py-3.5 text-[15px] leading-relaxed text-[#111111] placeholder:text-[#A3A3A3] transition-colors focus:border-[#111111] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-[14px] font-normal text-white transition-opacity duration-200 hover:opacity-85 disabled:opacity-40"
        >
          <span>{status === "sending" ? t.sending : t.send.replace(/\s*→\s*$/, "")}</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </button>

        {status === "sent" && (
          <p role="status" className="text-[14px] text-[#666666]">
            {t.opening}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2.5">
      <label htmlFor={name} className="block text-[13px] font-medium text-[#555555]">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-[8px] border border-black/[0.09] bg-white px-4 py-3.5 text-[15px] text-[#111111] placeholder:text-[#A3A3A3] transition-colors focus:border-[#111111] focus:outline-none"
      />
    </div>
  );
}

function Radios({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="block text-[13px] font-medium text-[#555555]">{label}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} className="peer sr-only" />
            <span className="block rounded-full border border-black/[0.1] bg-white px-4 py-2 text-[14px] text-[#444444] transition-all duration-200 hover:border-black/30 hover:text-[#111111] peer-checked:border-[#111111] peer-checked:bg-[#111111] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#111111]">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
