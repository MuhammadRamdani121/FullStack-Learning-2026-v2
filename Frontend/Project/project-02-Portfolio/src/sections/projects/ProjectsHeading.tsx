import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ProjectsHeading() {
  return (
    <div className="mb-12 flex flex-col justify-between gap-4 text-justify sm:flex-row sm:items-end">
      <div>
        <h2
          data-reveal
          id="projects-heading"
          className="text-text text-3xl font-bold md:text-4xl"
        >
          Featured Projects
        </h2>

        <p data-reveal className="text-text-muted mt-3 max-w-xl">
          Some projects I've built while learning and developing my skills.
        </p>
      </div>

      <Link
        data-reveal
        to="/projects"
        className="text-brand hover:text-brand-hover inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        View All Projects
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
