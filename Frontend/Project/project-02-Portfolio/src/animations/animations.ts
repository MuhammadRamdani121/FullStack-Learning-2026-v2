export const smoothAnimation = {
  duration: 0.8,
  ease: "power3.out",
};

export const fadeUp = {
  from: {
    opacity: 0,
    y: 30,
  },
  to: {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power3.out",
  },
};

export const fadeIn = {
  from: {
    opacity: 0,
  },
  to: {
    opacity: 1,
    duration: 0.8,
    ease: "power2.out",
  },
};

export const staggerAnimation = {
  stagger: 0.15,
  duration: 0.8,
  ease: "power3.out",
};

export const scrollReveal = {
  y: 30,
  duration: 0.8,
  stagger: 0.15,
  start: "top 85%",
  once: true,
};
