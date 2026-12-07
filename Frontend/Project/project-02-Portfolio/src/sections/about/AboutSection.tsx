import { useScrollReveal } from "../../hooks/useScrollReveal";

import AboutContent from "./AboutContent";
import DeveloperProfile from "./DeveloperProfile";

export default function AboutSection() {
  const sectionRef = useScrollReveal<HTMLElement>({
    y: 30,
    duration: 0.8,
    stagger: 0.15,
    start: "top 80%",
    once: false,
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="border-border border-t py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <AboutContent />
        <DeveloperProfile />
      </div>
    </section>
  );
}
