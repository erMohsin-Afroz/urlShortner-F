"use client";

import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle light and dark theme"
      aria-pressed={isDark}
      className="relative flex h-9 w-[72px] items-center rounded-full border border-black/10 bg-[#eef3ee] p-1 transition-colors dark:border-white/10 dark:bg-[#162019]"
    >
      <span
        className={`absolute h-7 w-7 rounded-full bg-[#84cc16] shadow-sm transition-transform duration-200 ${
          isDark ? "translate-x-[34px]" : "translate-x-0"
        }`}
      />
      <span className="relative z-10 flex w-full items-center justify-between px-1.5">
        <Sun
          className={`h-4 w-4 transition-colors ${
            !isDark ? "text-black" : "text-neutral-400"
          }`}
        />
        <Moon
          className={`h-4 w-4 transition-colors ${
            isDark ? "text-black" : "text-neutral-500"
          }`}
        />
      </span>
    </button>
  );
}