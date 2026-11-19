"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const budgets = ["< 5k€", "5–15k€", "15–50k€", "50k€+"];
const scopes = ["Website", "Mobile App", "Brand", "Enterprise System"];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    const subject = `NeaEras — new inquiry from ${fd.get("name") ?? "site"}`;
    const body = [
      `Name: ${fd.get("name")}`,
      `Email: ${fd.get("email")}`,
      `Scope: ${fd.get("scope")}`,
      `Budget: ${fd.get("budget")}`,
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
      <Field label="01 / Name" name="name" required placeholder="Your name" />
      <Field
        label="02 / Email"
        name="email"
        type="email"
        required
        placeholder="you@domain.com"
      />
      <Radios label="03 / Scope" name="scope" options={scopes} />
      <Radios label="04 / Budget" name="budget" options={budgets} />
      <div className="space-y-3">
        <label className="block text-[10px] uppercase tracking-widest text-bone/40">
          05 / Tell us about the project
        </label>
        <textarea
          name="message"
          rows={6}
          required
          placeholder="What are you building, and when does it need to ship?"
          className="w-full bg-transparent border-b hairline focus:border-gold outline-none py-3 text-lg resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-3 text-xs uppercase tracking-widest border-b hairline pb-2 hover:text-gold hover:border-gold transition-colors disabled:opacity-40"
        data-hover
      >
        {status === "sending" ? "Sending…" : "Send inquiry →"}
      </button>
      {status === "sent" && (
        <p className="text-xs uppercase tracking-widest text-gold">
          Opening your mail client…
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
      <label className="block text-[10px] uppercase tracking-widest text-bone/40">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b hairline focus:border-gold outline-none py-3 text-lg"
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
    <div className="space-y-3">
      <label className="block text-[10px] uppercase tracking-widest text-bone/40">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="cursor-pointer"
            data-hover
          >
            <input type="radio" name={name} value={o} className="peer sr-only" />
            <span className="block text-sm px-4 py-2 border hairline peer-checked:border-gold peer-checked:text-gold transition-colors">
              {o}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
