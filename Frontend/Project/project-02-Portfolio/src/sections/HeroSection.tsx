import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "../animations/gsap";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from("[data-hero='greeting']", {
          opacity: 0,
          y: 25,
          duration: 0.7,
        })
        .from(
          "[data-hero='name']",
          {
            opacity: 0,
            y: 35,
            duration: 0.8,
          },
          "-=0.4",
        )
        .from(
          "[data-hero='role'], [data-hero='description']",
          {
            opacity: 0,
            y: 25,
            duration: 0.7,
            stagger: 0.2,
          },
          "-=0.4",
        )
        .from(
          "[data-hero='actions']",
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
          },
          "-=0.3",
        )
        .from(
          "[data-hero='downloads']",
          {
            opacity: 0,
            y: 15,
            duration: 0.6,
          },
          "-=0.35",
        )
        .from(
          "[data-hero='image']",
          {
            opacity: 0,
            scale: 0.85,
            duration: 1.1,
            ease: "power2.out",
          },
          "-=0.9",
        );
    },
    {
      scope: heroRef,
    },
  );

  return (
    <section
      ref={heroRef}
      className="flex min-h-[calc(100vh-80px)] items-center py-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        {/* Introduction */}
        <div className="order-2 space-y-6 md:order-1">
          <p
            data-hero="greeting"
            className="text-brand font-medium tracking-widest uppercase"
          >
            Hello, I'm
          </p>

          <h1
            data-hero="name"
            className="text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl"
          >
            Muhammad Ramdani
          </h1>

          <h2
            data-hero="role"
            className="text-brand text-2xl font-semibold sm:text-3xl"
          >
            Junior Full Stack Developer
          </h2>

          <p
            data-hero="description"
            className="text-text-secondary max-w-xl leading-relaxed"
          >
            Saya seorang lulusan Teknik Informatika yang memiliki ketertarikan
            dalam pengembangan web. Saya senang mempelajari teknologi baru,
            membangun aplikasi, dan mengembangkan kemampuan sebagai developer.
          </p>

          {/* Main navigation actions */}
          <div data-hero="actions" className="flex flex-wrap gap-4">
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
          <div data-hero="downloads" className="flex flex-wrap gap-3 pt-2">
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
        <div
          data-hero="image"
          className="order-1 flex justify-center md:order-2 md:justify-end"
        >
          <img
            src="/images/FotoDiri.png"
            alt="Foto Muhammad Ramdani"
            className="border-border aspect-square w-64 rounded-full border-4 object-cover shadow-2xl sm:w-80 lg:w-100"
          />
        </div>
      </div>
    </section>
  );
}
