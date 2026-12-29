"use client";
import { useState } from "react";

export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-line"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 2200);
        } catch {
          // Clipboard blocked: the address stays selectable right above.
        }
      }}
    >
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
