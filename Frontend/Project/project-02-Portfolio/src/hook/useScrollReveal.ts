import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../animations/gsap";

interface UseScrollRevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  once?: boolean;
}

export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: UseScrollRevealOptions = {},
) {
  const containerRef = useRef<T>(null);

  const {
    y = 30,
    duration = 0.8,
    delay = 0,
    stagger = 0,
    start = "top 85%",
    once = true,
  } = options;

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const elements = container.querySelectorAll("[data-reveal]");

      if (!elements.length) return;

      gsap.fromTo(
        elements,
        {
          opacity: 0,
          y,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start,
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [y, duration, delay, stagger, start, once],
    },
  );

  return containerRef;
}
