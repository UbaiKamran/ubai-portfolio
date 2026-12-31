"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { SITE } from "@/lib/site";

const format = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" });

const everyMinute = (update: () => void) => {
  const timer = window.setInterval(update, 10_000);
  return () => window.clearInterval(timer);
};

/** The time where I am, so people know whether to expect a quick reply. */
export function LahoreTime() {
  const time = useSyncExternalStore(
    everyMinute,
    () => format.format(new Date()),
    () => "",
  );
  return time ? <>It’s {time} here now.</> : null;
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
    } catch {
      // The address is right beside the button, ready to select.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 pl-2 sm:pl-4 text-base font-semibold underline decoration-2 underline-offset-[0.3em]"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> email address</span>
    </button>
  );
}
