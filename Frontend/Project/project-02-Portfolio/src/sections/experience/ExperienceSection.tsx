import { useScrollReveal } from "../../hooks/useScrollReveal";

import ExperienceHeading from "./ExperienceHeading";
import ExperienceTimeline from "./ExperienceTimeline";

export default function ExperienceSection() {
  const sectionRef = useScrollReveal<HTMLElement>({
    y: 30,
    duration: 0.8,
    stagger: 0.2,
    start: "top 80%",
    once: false,
  });

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="border-border border-t py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <ExperienceHeading />
        <ExperienceTimeline />
      </div>
    </section>
  );
}
