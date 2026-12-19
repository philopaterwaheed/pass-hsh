"use client";

import { useEffect, useState, useTransition } from "react";
import { derivePasswordHash } from "@/lib/hash";

export function HashForm() {
  const [password, setPassword] = useState("");
  const [text, setText] = useState("");
  const [hash, setHash] = useState("");
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!password || !text) {
      setHash("");
      return;
    }

    let cancelled = false;
    const timeoutId = window.setTimeout(() => {
      startTransition(() => {
        void derivePasswordHash(password, text).then((value) => {
          if (!cancelled) setHash(value);
        });
      });
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [password, text]);

  async function copyHash() {
    if (!hash) return;
    await navigator.clipboard.writeText(hash);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="anim-rise-delay w-full max-w-xl space-y-6">
      <label className="block space-y-2">
        <span className="text-sm tracking-wide text-[var(--muted)]">
          Master password
        </span>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            autoComplete="off"
            spellCheck={false}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your secret passphrase"
            className="w-full rounded-lg border border-[var(--line)] bg-[var(--bg-input)] px-4 py-3 pr-24 text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs text-[var(--muted)] transition hover:text-[var(--ink)]"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </label>

      <label className="block space-y-2">
        <span className="text-sm tracking-wide text-[var(--muted)]">
          Context text
        </span>
        <input
          type="text"
          autoComplete="off"
          spellCheck={false}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Site, service, or label — e.g. github.com"
          className="w-full rounded-lg border border-[var(--line)] bg-[var(--bg-input)] px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]"
          style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
        />
      </label>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm tracking-wide text-[var(--muted)]">
            Derived hash
          </span>
          {isPending && password && text ? (
            <span className="text-xs text-[var(--muted)]">Computing…</span>
          ) : null}
        </div>
        <div className="flex gap-2">
          <output
            className="min-h-[3.25rem] flex-1 break-all rounded-lg border border-[var(--line)] bg-[var(--bg-panel)] px-4 py-3 text-sm text-[var(--accent)]"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            aria-live="polite"
          >
            {hash || (
              <span className="text-[var(--muted)]">
                Enter both fields to generate
              </span>
            )}
          </output>
          <button
            type="button"
            onClick={copyHash}
            disabled={!hash}
            className="shrink-0 rounded-lg border border-[var(--line)] bg-[var(--bg-panel)] px-4 text-sm font-medium text-[var(--ink)] transition enabled:hover:border-[var(--accent)] enabled:hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="text-xs leading-relaxed text-[var(--muted)]">
          Same password + text always produce the same hash. Computed locally
          with Argon2id + HMAC-SHA256 — nothing leaves your browser.
        </p>
      </div>
    </div>
  );
}
