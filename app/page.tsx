"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Link2, Loader2 } from "lucide-react";
import { ResultCard } from "@/components/ResultCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { shortenUrl } from "@/services/urlShortenerApi";

const THEME_STORAGE_KEY = "shortly-theme";

export default function HomePage() {
  const [isDark, setIsDark] = useState(true);
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    const shouldBeDark = saved ? saved === "dark" : true;
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  // Wake up Render free-tier backend as soon as the page loads
  useEffect(() => {
    const controller = new AbortController();
    const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080").replace(/\/+$/, "");

    fetch(`${baseUrl}/healthz`, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
    }).catch(() => {
      // Ignore silent warmup errors; real errors are shown on form submit
    });

    return () => controller.abort();
  }, []);

  const handleToggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    window.localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("Please paste a URL to shorten.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await shortenUrl({ url, expiry: 24 });
      setShortUrl(result.short);
    } catch (err) {
      setShortUrl("");
      setError(err instanceof Error ? err.message : "Unable to shorten URL.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#f7faf4] px-4 py-5 transition-colors dark:bg-[#0b1017] sm:px-8 sm:py-6">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(142,240,29,0.22),transparent_38%),radial-gradient(circle_at_10%_90%,rgba(142,240,29,0.18),transparent_38%)] dark:bg-[radial-gradient(circle_at_88%_10%,rgba(142,240,29,0.26),transparent_36%),radial-gradient(circle_at_10%_90%,rgba(142,240,29,0.22),transparent_34%)]" />

      <div className="pointer-events-none fixed right-6 top-28 h-28 w-28 dot-grid opacity-35 dark:opacity-30 sm:right-12" />
      <div className="pointer-events-none fixed bottom-20 left-6 h-28 w-28 dot-grid opacity-35 dark:opacity-30 sm:left-12" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border border-black/8 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#141a21]/65 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8ef01d] text-black shadow-[0_0_20px_rgba(142,240,29,0.25)]">
            <Link2 className="h-5 w-5 stroke-[2.25]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Shortly
          </span>
        </div>

        <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-[780px] flex-1 flex-col items-center justify-center py-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#8ef01d]/35 bg-[#effae0] px-4 py-1.5 text-sm font-medium text-[#3f6212] dark:border-[#8ef01d]/25 dark:bg-[#152216]/90 dark:text-[#a3f32f]">
          <Link2 className="h-4 w-4" />
          <span>Simple URL Shortener</span>
        </div>

        <h1 className="mt-6 text-center text-5xl font-extrabold leading-[1.08] tracking-tight text-neutral-950 dark:text-white sm:text-6xl">
          Short links.
          <span className="block text-[#65a30d] dark:text-[#8ef01d]">Big possibilities.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-center text-base leading-relaxed text-neutral-600 dark:text-neutral-200/90 sm:text-lg">
          Paste your long URL below and get a short, shareable link in just seconds.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 w-full">
          <div className="flex flex-col gap-2.5 rounded-2xl border border-black/10 bg-white/95 p-2 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#182029]/85 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-3 px-4 py-2.5">
              <Link2 className="h-5 w-5 shrink-0 text-neutral-400" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste your long URL here..."
                className="w-full bg-transparent text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none dark:text-white dark:placeholder:text-neutral-300/75"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8ef01d] px-6 py-3.5 text-base font-semibold text-black transition hover:bg-[#9ef535] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Shortening...</span>
                </>
              ) : (
                <>
                  <span>Shorten URL</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="mt-3 text-center text-sm font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </form>

        {shortUrl && (
          <div className="w-full">
            <ResultCard shortUrl={shortUrl} />
          </div>
        )}
      </section>

      <footer className="relative z-10 mx-auto w-full max-w-6xl border-t border-black/10 pt-5 text-center text-sm text-neutral-500 dark:border-white/10 dark:text-neutral-300/80">
        © 2026 <span className="font-semibold text-[#65a30d] dark:text-[#8ef01d]">Shortly</span>. All rights reserved.
      </footer>
    </main>
  );
}