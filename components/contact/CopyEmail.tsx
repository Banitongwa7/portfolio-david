"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import IconSwap from "@/components/site/IconSwap";
import s from "./contact.module.css";

// Copies the email address and says so for two seconds.
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      toast.error("Could not copy the email address.");
    }
  };

  return (
    <>
      <button type="button" className={s.copy} onClick={copy}>
        <IconSwap
          active={copied}
          off={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
          }
          on={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          }
        />
        {copied ? "Copied" : "Copy"}
        <span className="sr"> email address</span>
      </button>
      <span className="sr" aria-live="polite">
        {copied ? "Email address copied to the clipboard" : ""}
      </span>
    </>
  );
}
