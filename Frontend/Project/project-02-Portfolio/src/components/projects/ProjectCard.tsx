import type { Project } from "../../types/project";
import { GitBranch, ExternalLink, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group border-border bg-surface hover:border-brand/50 hover:shadow-brand/5 flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Project Thumbnail */}
      <div className="bg-background relative aspect-video shrink-0 overflow-hidden">
        {/* Fallback */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-brand/20 text-6xl font-bold">
            {project.title.charAt(0)}
          </span>
        </div>

        {/* Image */}
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            className="relative h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="border-border bg-background/90 text-text-primary rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        {/* Title & Description */}
        <div>
          <h3 className="text-text-primary group-hover:text-brand mb-2 line-clamp-2 min-h-[3.5rem] text-lg font-semibold transition-colors">
            {project.title}
          </h3>

          <p className="text-text-secondary line-clamp-3 min-h-[4.5rem] text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        <div className="min-h-[52px]">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="border-border bg-background text-text-secondary rounded-md border px-2.5 py-1 text-xs"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Project Actions */}
        <div className="border-border mt-auto flex flex-wrap items-center gap-2 border-t pt-4">
          {/* View Project */}
          <Link
            to={`/projects/${project.slug}`}
            className="bg-brand text-background hover:bg-brand-hover inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            Lihat Project
            <ArrowUpRight size={16} />
          </Link>

          {/* GitHub */}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="border-border text-text-primary hover:border-brand hover:bg-surface-light inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors"
            >
              <GitBranch size={16} />
              GitHub
            </a>
          )}

          {/* Live Demo */}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="border-border text-text-primary hover:border-brand hover:bg-surface-light inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors"
            >
              <ExternalLink size={16} />
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
