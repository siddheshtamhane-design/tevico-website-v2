"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";

const FIELDS = [
  { id: "name", label: "Name", type: "text", placeholder: "Your name", autoComplete: "name", required: true },
  { id: "company", label: "Company", type: "text", placeholder: "Company name", autoComplete: "organization", required: false },
  { id: "email", label: "Email", type: "email", placeholder: "you@company.com", autoComplete: "email", required: true },
  { id: "phone", label: "Phone number", type: "tel", placeholder: "+91", autoComplete: "tel", required: false },
];

const INPUT =
  "w-full border border-[#00303D]/25 bg-white px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-secondary focus:ring-2 focus:ring-primary/25";

/** Contact form card: name, company, email, phone. */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent)
    return (
      <div className="tv-card flex flex-col items-center p-8 text-center sm:p-10" role="status">
        <CircleCheck className="size-10 text-primary" strokeWidth={1.6} aria-hidden />
        <p className="mt-4 text-lg font-semibold">Thanks, we have your message.</p>
        <p className="mt-1 text-sm text-foreground/75">One of our experts will get back to you shortly.</p>
      </div>
    );

  return (
    <form
      id="contact-form"
      className="tv-card scroll-mt-28 p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: send to the CRM / sales inbox.
        setSent(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.id}>
            <label htmlFor={`contact-${f.id}`} className="mb-2 block text-sm font-semibold">
              {f.label}
              {!f.required && <span className="ml-1 font-normal text-foreground/55">(optional)</span>}
            </label>
            <input
              id={`contact-${f.id}`}
              name={f.id}
              type={f.type}
              required={f.required}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              className={INPUT}
            />
          </div>
        ))}
      </div>
      <button
        type="submit"
        className="tv-btn tv-ico-hover mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-tv bg-primary px-5 text-sm font-semibold text-primary-foreground"
      >
        Get in touch <ArrowRight className="size-4" aria-hidden />
      </button>
      <p className="mt-4 text-xs text-foreground/70">
        We use your details only to reply. See our{" "}
        <Link href="#" className="font-medium text-secondary underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
