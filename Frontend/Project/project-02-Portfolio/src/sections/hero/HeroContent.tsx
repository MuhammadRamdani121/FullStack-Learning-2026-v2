import { Link } from "react-router-dom";

export default function HeroContent() {
  return (
    <div className="order-2 space-y-6 md:order-1">
      <h1
        data-hero="name"
        className="text-center text-4xl leading-tight font-bold sm:text-5xl lg:text-5xl"
      >
        Muhammad Ramdani
      </h1>

      <h2
        data-hero="role"
        className="text-brand text-center text-2xl font-semibold sm:text-3xl"
      >
        Junior Full Stack Developer
      </h2>

      <p
        data-hero="description"
        className="text-text-secondary max-w-xl text-justify leading-relaxed"
      >
        Lulusan S1 Teknik Informatika Universitas Pamulang yang memiliki
        ketertarikan pada pengembangan aplikasi web. Memiliki pengalaman magang
        sebagai Web Developer dan Desktop App Developer, serta mengembangkan
        berbagai proyek aplikasi menggunakan teknologi frontend, backend, dan
        database. Terus belajar untuk meningkatkan kemampuan dan mengembangkan
        solusi digital yang bermanfaat.
      </p>

      <div data-hero="actions" className="flex flex-wrap justify-center gap-4">
        {/* Primary Button */}
        <Link
          to="/projects"
          className="bg-brand text-background hover:bg-brand-hover rounded-xl px-6 py-3 font-medium transition-colors"
        >
          View Projects
        </Link>

        {/* Secondary Button */}
        <a
          href="#contact"
          className="border-border text-text-primary hover:bg-surface rounded-xl border px-6 py-3 font-medium transition-colors"
        >
          Contact Me
        </a>
      </div>

      <div
        data-hero="downloads"
        className="flex flex-wrap justify-center gap-3 pt-2"
      >
        <a
          href="/downloads/CV-Muhammad-Ramdani.pdf"
          download
          className="border-border text-text-secondary hover:border-brand hover:text-brand rounded-lg border px-4 py-2 text-sm transition-colors"
        >
          Download CV ↓
        </a>

        <a
          href="/downloads/Portfolio-Muhammad-Ramdani.pdf"
          download
          className="border-border text-text-secondary hover:border-brand hover:text-brand rounded-lg border px-4 py-2 text-sm transition-colors"
        >
          Download Portfolio ↓
        </a>
      </div>
    </div>
  );
}
