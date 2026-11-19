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
      `${t.scope}: ${fd.get("scope")}`,
      `${t.budget}: ${fd.get("budget")}`,
      "",
      `${fd.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:hello@neaeras.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10">
      <Field label={`01 / ${t.name}`} name="name" required placeholder={t.namePlaceholder} />
      <Field
        label={`02 / ${t.email}`}
        name="email"
        type="email"
        required
        placeholder={t.emailPlaceholder}
      />
      <Radios label={`03 / ${t.scope}`} name="scope" options={t.scopes} />
      <Radios label={`04 / ${t.budget}`} name="budget" options={budgets} />
      <div className="space-y-3">
        <label htmlFor="message" className="label block text-ink/60">
          05 / {t.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder={t.messagePlaceholder}
          className="w-full resize-none border-b hairline bg-transparent py-3 text-lg outline-none placeholder:text-ink/35 focus:border-ink"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-wide text-ink transition-transform hover:scale-[1.03] disabled:opacity-40"
      >
        {status === "sending" ? t.sending : t.send}
      </button>
      {status === "sent" && (
        <p role="status" className="label text-ink/70">
          {t.opening}
        </p>
      )}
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
    <div className="space-y-3">
      <label htmlFor={name} className="label block text-ink/60">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full border-b hairline bg-transparent py-3 text-lg outline-none placeholder:text-ink/35 focus:border-ink"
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
      <legend className="label mb-3 block text-ink/60">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} className="peer sr-only" />
            <span className="block rounded-full border border-ink/30 px-5 py-2.5 text-sm transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
