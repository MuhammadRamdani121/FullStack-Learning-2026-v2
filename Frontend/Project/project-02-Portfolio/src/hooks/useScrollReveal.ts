import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "../animations/gsap";
import { scrollReveal } from "../animations/animations";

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
    y = scrollReveal.y,
    duration = scrollReveal.duration,
    delay = 0,
    stagger = scrollReveal.stagger,
    start = scrollReveal.start,
    once = scrollReveal.once,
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
