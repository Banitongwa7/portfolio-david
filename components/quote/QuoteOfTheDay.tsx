"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { FaXTwitter } from "react-icons/fa6";
import { toast } from "react-toastify";
import Quotes from "@/data/quotes.json";
import { Hex, Sparkle } from "@/components/site/shapes";
import IconSwap from "@/components/site/IconSwap";
import { toLocalIsoDate } from "@/utils/format";
import s from "./quote.module.css";

// The quote depends on the visitor's local date, which the server can't know,
// so it is only resolved in the browser to keep server and client HTML equal.
const subscribe = () => () => {};
const getToday = () => new Date().toDateString();
const getServerToday = () => null;

// The data uses "--" for a dash; show the real character.
const tidy = (text: string) => text.replace(/\s--\s/g, " — ");

const icon = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export default function QuoteOfTheDay() {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const currentDate = today ? new Date(today) : null;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const quote = currentDate
    ? Quotes.find((q) => q.day === currentDate.getDate() && q.month === currentDate.getMonth() + 1) || Quotes[0]
    : null;

  const formattedDate = currentDate?.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const text = quote ? tidy(quote.quote) : "";
  const shareText = quote ? `“${text}” ${quote.author}` : "";

  const copy = async () => {
    if (!quote) return;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
    } catch {
      toast.error("Could not copy the quote.");
    }
  };

  return (
    <section className={`sky-lines ${s.qod}`} aria-labelledby="page-title">
      <div className={`wrap ${s.inner}`}>
        <p className={s.date}>
          <svg {...icon}>
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18" />
            <path d="M8 3v4" />
            <path d="M16 3v4" />
          </svg>
          {currentDate ? <time dateTime={toLocalIsoDate(currentDate)}>{formattedDate}</time> : "Today"}
        </p>
        <h1 id="page-title" className="h-display">
          Quote of the day
        </h1>

        <div className={s.stage}>
          <Hex className={`${s.hexFill} only-wide`} size={180} />
          <Hex className={`${s.hexLine} only-wide`} size={150} stroke="var(--ink)" />
          <Sparkle className={s.spark} size={40} />
          <figure className={s.figure}>
            <span className={s.mark} aria-hidden="true">
              “
            </span>
            {quote ? (
              <>
                <blockquote>
                  <p>{text}</p>
                </blockquote>
                <figcaption>
                  <cite>{quote.author}</cite>
                </figcaption>
              </>
            ) : (
              <div className={s.skeleton} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            )}
          </figure>
        </div>

        {/* Rendered empty on the server so the page doesn't jump once the quote is known. */}
        <div className={s.actions}>
          {quote && (
            <>
              <button type="button" className="btn btn-ink" onClick={copy}>
                <IconSwap
                  active={copied}
                  off={
                    <svg {...icon}>
                      <rect x="9" y="9" width="12" height="12" rx="2" />
                      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                    </svg>
                  }
                  on={
                    <svg {...icon}>
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  }
                />
                {copied ? "Quote copied" : "Copy quote"}
              </button>
              <a
                className="btn btn-outline"
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaXTwitter aria-hidden="true" />
                Share on X<span className="sr"> (opens in a new tab)</span>
              </a>
            </>
          )}
          <span className="sr" aria-live="polite">
            {copied ? "Quote copied to the clipboard" : ""}
          </span>
        </div>
        <p className={s.note}>A new quote every day, {Quotes.length} in all. Come back tomorrow.</p>
      </div>
    </section>
  );
}
