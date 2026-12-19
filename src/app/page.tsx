import { HashForm } from "@/components/HashForm";

export default function Home() {
  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-16 sm:px-10">
      <header className="anim-rise mb-10 space-y-4">
        <p
          className="text-sm tracking-[0.2em] text-[var(--accent)] uppercase"
          style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
        >
          pass-hsh
        </p>
        <div className="accent-line h-px w-16 bg-[var(--accent)]" />
        <h1 className="max-w-lg text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          Deterministic passwords from a secret and a label.
        </h1>
        <p className="max-w-md text-base leading-relaxed text-[var(--muted)]">
          Enter your master password and a context string. The hash you get back
          is stable — reuse the same pair anytime to recover the same password.
        </p>
      </header>

      <HashForm />

      <footer
        className="anim-rise-late mt-14 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]"
        style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
      >
        <span>Philopaater Waheed</span>
        <span aria-hidden="true" className="text-[var(--line)]">
          /
        </span>
        <a
          href="https://github.com/philopaterwaheed"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="text-[var(--accent)] transition-opacity hover:opacity-75"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
            <path d="M12 .7a11.3 11.3 0 0 0-3.57 22c.57.1.78-.24.78-.55v-2.16c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.53-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.44-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.14 1.17A10.9 10.9 0 0 1 12 6.04c.97 0 1.93.13 2.84.38 2.18-1.48 3.14-1.17 3.14-1.17.62 1.58.23 2.74.11 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.23 5.64.41.35.77 1.05.77 2.12v3.14c0 .31.2.66.78.55A11.3 11.3 0 0 0 12 .7Z" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/philopater-waheed-561292227/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="text-[var(--accent)] transition-opacity hover:opacity-75"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
            <path d="M6.5 8.2H3.1V21h3.4V8.2ZM4.8 3A2 2 0 1 0 4.8 7a2 2 0 0 0 0-4ZM21 13.7c0-3.9-2.1-5.7-4.9-5.7-2.3 0-3.3 1.25-3.85 2.13V8.2H8.85V21h3.4v-6.34c0-1.67.32-3.29 2.39-3.29 2.05 0 2.07 1.91 2.07 3.4V21H20.1v-7.3H21Z" />
          </svg>
        </a>
        <a
          href="https://philopaterwaheed.github.io/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Personal website"
          title="Personal website"
          className="text-[var(--accent)] transition-opacity hover:opacity-75"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
        </a>
      </footer>
    </main>
  );
}
