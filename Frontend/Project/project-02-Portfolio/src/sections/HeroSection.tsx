import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center py-16">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        {/* Introduction */}
        <div className="order-2 space-y-6 md:order-1">
          <p className="text-brand font-medium tracking-widest uppercase">
            Hello, I'm
          </p>

          <h1 className="text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Muhammad Ramdani
          </h1>

          <h2 className="text-brand text-2xl font-semibold sm:text-3xl">
            Junior Full Stack Developer
          </h2>

          <p className="text-text-secondary max-w-xl leading-relaxed">
            Saya seorang lulusan Teknik Informatika yang memiliki ketertarikan
            dalam pengembangan web. Saya senang mempelajari teknologi baru,
            membangun aplikasi, dan mengembangkan kemampuan sebagai developer.
          </p>

          {/* Main navigation actions */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="bg-brand hover:bg-brand-hover rounded-xl px-6 py-3 font-medium text-white transition"
            >
              View Projects
            </Link>

            <a
              href="#contact"
              className="border-border hover:bg-surface rounded-xl border px-6 py-3 font-medium transition"
            >
              Contact Me
            </a>
          </div>

          {/* Download documents */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/downloads/CV-Muhammad-Ramdani.pdf"
              download
              className="border-border text-text-secondary hover:border-brand hover:text-brand rounded-lg border px-4 py-2 text-sm transition"
            >
              Download CV ↓
            </a>

            <a
              href="/downloads/Portfolio-Muhammad-Ramdani.pdf"
              download
              className="border-border text-text-secondary hover:border-brand hover:text-brand rounded-lg border px-4 py-2 text-sm transition"
            >
              Download Portfolio ↓
            </a>
          </div>
        </div>

        {/* Profile image */}
        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <img
            src="images/FotoDiri.png"
            alt="Foto Muhammad Ramdani"
            className="border-border aspect-square w-64 rounded-full border-4 object-cover shadow-2xl sm:w-80 lg:w-100"
          />
        </div>
      </div>
    </section>
  );
}
