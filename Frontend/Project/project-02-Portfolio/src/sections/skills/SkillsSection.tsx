import { useScrollReveal } from "../../hooks/useScrollReveal";

import SkillsHeading from "./SkillsHeading";
import SkillsGrid from "./SkillsGrid";

export default function SkillsSection() {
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
      id="skills"
      aria-labelledby="skills-heading"
      className="border-border border-t py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SkillsHeading />
        <SkillsGrid />
      </div>
    </section>
  );
}
