"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Link2 } from "lucide-react";
import { normalizeHref } from "@/services/urlShortenerApi";

interface ResultCardProps {
  shortUrl: string;
}

export function ResultCard({ shortUrl }: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const href = normalizeHref(shortUrl);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-[#8ef01d]/25 bg-[#eef8df]/90 p-5 backdrop-blur-md transition-colors dark:border-[#8ef01d]/20 dark:bg-[#132116]/75">
      <div className="mb-3.5 flex items-center gap-2.5 text-sm font-semibold text-[#1a2e05] dark:text-white">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#8ef01d] text-black">
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
        <span>Your shortened link is ready!</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-black/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#0b1017]/90">
          <Link2 className="h-4 w-4 shrink-0 text-[#65a30d] dark:text-[#8ef01d]" />
          <span className="truncate font-sans text-sm font-medium text-[#3f6212] dark:text-[#a3f32f]">
            {href}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#8ef01d] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#9ef535] sm:flex-initial"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-100 dark:border-white/15 dark:bg-[#1a222b] dark:text-white dark:hover:bg-[#232d38] sm:flex-initial"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Open</span>
          </a>
        </div>
      </div>
    </div>
  );
}