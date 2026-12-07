import { projects } from "../../data/projects";
import ProjectCard from "../../components/projects/ProjectCard";

export default function FeaturedProjects() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 6);

  if (featuredProjects.length === 0) {
    return (
      <div className="border-border bg-surface rounded-2xl border p-12 text-center">
        <p className="text-text-muted">Projects will be displayed here soon.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featuredProjects.map((project) => (
        <div key={project.id} data-reveal>
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}
