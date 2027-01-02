"use client";

import { useState } from "react";

import { CheckIcon, CopyIcon } from "@phosphor-icons/react";

const COPIED_MS = 2000;

export function CopyEmailButton({ email }: { email: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), COPIED_MS);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="flex min-h-11 items-center gap-2 text-[15px] font-medium text-soft transition-colors hover:text-white"
    >
      {isCopied ? <CheckIcon weight="bold" className="size-4 text-live" /> : <CopyIcon weight="bold" className="size-4" />}
      <span aria-live="polite">{isCopied ? "Copied" : email}</span>
    </button>
  );
}
