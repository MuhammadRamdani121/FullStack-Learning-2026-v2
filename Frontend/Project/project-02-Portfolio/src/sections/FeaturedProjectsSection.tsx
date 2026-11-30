import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCard from "../components/projects/ProjectCard";

export default function FeaturedProjectsSection() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 6);

  return (
    <section
      id="projects"
      className="scroll-mt-24 px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-brand mb-3 block text-sm font-medium tracking-[0.2em] uppercase">
              My Work
            </span>

            <h2 className="text-text text-3xl font-bold md:text-4xl">
              Featured Projects
            </h2>

            <p className="text-text-muted mt-3 max-w-xl">
              Some projects I've built while learning and developing my skills.
            </p>
          </div>

          {/* View All */}
          <Link
            to="/projects"
            className="text-brand hover:text-brand-hover inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            View All Projects
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Projects Grid */}
        {featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="border-border bg-surface rounded-2xl border p-12 text-center">
            <p className="text-text-muted">
              Projects will be displayed here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
