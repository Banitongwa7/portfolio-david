"use client";

import { useState } from "react";
import { HiCheck } from "react-icons/hi2";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { toast } from "react-toastify";
import s from "./article.module.css";

function LinkIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </svg>
  );
}

export default function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const encoded = encodeURIComponent(url);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy the link. Copy it from the address bar instead.");
    }
  };

  return (
    <div className={s.share}>
      <p className={s.shareTitle}>Share this article</p>
      <div className={s.shareBtns}>
        <button type="button" className={s.shareBtn} onClick={copy}>
          {copied ? <HiCheck aria-hidden="true" /> : <LinkIcon />}
          {copied ? "Link copied" : "Copy link"}
        </button>
        <a
          className={s.shareBtn}
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin aria-hidden="true" />
          LinkedIn<span className="sr"> (opens in a new tab)</span>
        </a>
        <a
          className={s.shareBtn}
          href={`https://twitter.com/intent/tweet?url=${encoded}&text=${encodeURIComponent(title)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaXTwitter aria-hidden="true" className={s.x} />
          Post on X<span className="sr"> (opens in a new tab)</span>
        </a>
      </div>
      <span className="sr" aria-live="polite">
        {copied ? "Link copied to the clipboard" : ""}
      </span>
    </div>
  );
}
