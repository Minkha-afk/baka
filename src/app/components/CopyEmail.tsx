"use client";

import { useState } from "react";
import { Icon } from "./Icons";

/** Small neumorphic copy-to-clipboard button with a confirmation state. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="btn-ghost magnetic !px-5"
    >
      <Icon name={copied ? "check" : "copy"} size={17} className={copied ? "text-[#16a34a]" : ""} />
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
}
