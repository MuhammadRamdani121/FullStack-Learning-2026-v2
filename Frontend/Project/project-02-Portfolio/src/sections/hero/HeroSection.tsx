import { useGSAP } from "@gsap/react";
import { useRef } from "react";

import { gsap } from "../../animations/gsap";

import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play reset play reset",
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
      aria-label="Introduction"
      className="flex min-h-[calc(100vh-80px)] items-center py-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <HeroContent />
        <HeroImage />
      </div>
    </section>
  );
}
