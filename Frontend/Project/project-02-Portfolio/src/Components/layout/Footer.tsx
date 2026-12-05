import { ArrowUp, Code2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border bg-background border-t px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        {/* Brand */}
        <a
          href="#home"
          className="text-text hover:text-brand flex items-center gap-2 font-bold transition-colors"
        >
          <Code2 size={22} className="text-brand" />
          <span>Ramdani</span>
        </a>

        {/* Copyright */}
        <p className="text-text-muted text-center text-sm">
          © {currentYear} Muhammad Ramdani. All rights reserved.
        </p>

        {/* Back to Top */}
        <a
          href="#home"
          aria-label="Back to top"
          className="border-border text-text-muted hover:border-brand hover:bg-brand flex h-10 w-10 items-center justify-center rounded-lg border transition-all hover:text-white"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
