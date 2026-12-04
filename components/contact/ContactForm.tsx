"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { Arrow } from "@/components/site/shapes";
import s from "./contact.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "name" | "email" | "message";
type Values = Record<Field, string>;
const EMPTY: Values = { name: "", email: "", message: "" };

function validate(values: Values): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name.trim()) errors.name = "Enter your full name.";
  const email = values.email.trim();
  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter an email address like jane@company.com.";
  if (!values.message.trim()) errors.message = "Tell me a little about your project.";
  return errors;
}

function ErrorText({ id, children }: { id: string; children: string }) {
  return (
    <p className={s.err} id={id}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5" />
        <path d="M12 16h.01" />
      </svg>
      {children}
    </p>
  );
}

// The message form. It posts to /api/mail, shows each field's error under
// it, and swaps itself for a confirmation once the message is sent.
export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);
  // When the visitor first touched the form; the API turns away instant posts.
  const startedAt = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const doneTitle = useRef<HTMLHeadingElement>(null);
  // Where focus goes after the form and the confirmation swap places.
  const focusNext = useRef<"done" | "form" | null>(null);

  useEffect(() => {
    if (focusNext.current === "done") doneTitle.current?.focus();
    if (focusNext.current === "form") form.current?.querySelector<HTMLInputElement>("#name")?.focus();
    focusNext.current = null;
  }, [sentTo]);

  const change = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (["name", "email", "message"] as const).find((f) => found[f]);
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/mail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: values.name,
          email: values.email,
          message: values.message,
          startedAt: startedAt.current,
          website: trap.current?.value ?? "",
        }),
      });

      if (!res.ok) {
        // Validation and rate-limit answers explain what to do; show them.
        const data = await res.json().catch(() => null);
        if (res.status !== 500 && typeof data?.error === "string") {
          toast.error(data.error);
          return;
        }
        throw new Error(`Request failed with status ${res.status}`);
      }

      focusNext.current = "done";
      setSentTo({ name: values.name.trim(), email: values.email.trim() });
      setValues(EMPTY);
      setErrors({});
    } catch {
      toast.error("The message could not be sent. Try again, or write to me by email.");
    } finally {
      setSending(false);
    }
  };

  if (sentTo) {
    return (
      <div className={s.done} role="status">
        <span className={s.doneIcon} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" focusable="false">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="h2" ref={doneTitle} tabIndex={-1}>
          Message sent
        </h2>
        <p>
          Thanks, {sentTo.name}. I&apos;ll reply to {sentTo.email}.
        </p>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            focusNext.current = "form";
            setSentTo(null);
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const describe = (field: Field) => (errors[field] ? `${field}-err` : undefined);

  return (
    <form
      ref={form}
      id="contactForm"
      className={s.form}
      onSubmit={handleSubmit}
      onFocus={() => {
        if (!startedAt.current) startedAt.current = Date.now();
      }}
      noValidate
      aria-labelledby="form-title"
    >
      <div className={s.formHead}>
        <h2 id="form-title" className="h2">
          Send a message
        </h2>
        <p>All fields are required.</p>
      </div>
      <div className={s.trap} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input ref={trap} type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={s.two}>
        <div className={s.field}>
          <label htmlFor="name">Full name</label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            maxLength={100}
            placeholder="Jane Doe"
            required
            value={values.name}
            onChange={change("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe("name")}
          />
          {errors.name && <ErrorText id="name-err">{errors.name}</ErrorText>}
        </div>
        <div className={s.field}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            placeholder="jane@company.com"
            required
            value={values.email}
            onChange={change("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
          />
          {errors.email && <ErrorText id="email-err">{errors.email}</ErrorText>}
        </div>
      </div>
      <div className={s.field}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={5000}
          placeholder="Tell me about your project..."
          required
          value={values.message}
          onChange={change("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe("message")}
        />
        {errors.message && <ErrorText id="message-err">{errors.message}</ErrorText>}
      </div>
      <div className={s.formFoot}>
        <p>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          Your message goes straight to my inbox.
        </p>
        <button type="submit" className="btn btn-ink" disabled={sending}>
          {sending ? "Sending…" : "Send message"}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
