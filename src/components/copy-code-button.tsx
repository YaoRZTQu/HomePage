"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyCodeButtonProps = {
  code: string;
};

export function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors in insecure contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-xs text-muted transition-colors hover:bg-soft hover:text-foreground"
      aria-label="复制代码"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-accent" />
          <span className="text-accent">已复制</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5" />
          <span>复制</span>
        </>
      )}
    </button>
  );
}
