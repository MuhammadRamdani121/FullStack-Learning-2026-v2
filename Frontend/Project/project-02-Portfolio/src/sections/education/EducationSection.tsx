import { useScrollReveal } from "../../hooks/useScrollReveal";

import EducationHeading from "./EducatioHeading";
import EducationTimeline from "./EducationTimeline";

export default function EducationSection() {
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
      id="education"
      aria-labelledby="education-heading"
      className="border-border border-t py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <EducationHeading />
        <EducationTimeline />
      </div>
    </section>
  );
}
