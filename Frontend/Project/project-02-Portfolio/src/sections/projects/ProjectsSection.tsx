import { useScrollReveal } from "../../hooks/useScrollReveal";

import ProjectsHeading from "./ProjectsHeading";
import FeaturedProjects from "./FeaturedProjects";

export default function ProjectsSection() {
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
      id="projects"
      aria-labelledby="projects-heading"
      className="border-border scroll-mt-24 border-t px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl text-justify">
        <ProjectsHeading />
        <FeaturedProjects />
      </div>
    </section>
  );
}
