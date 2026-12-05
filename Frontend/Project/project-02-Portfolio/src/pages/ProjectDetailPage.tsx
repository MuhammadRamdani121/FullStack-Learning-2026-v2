import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Code2, FolderKanban } from "lucide-react";
import { projects } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="bg-background flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <FolderKanban size={48} className="text-brand mx-auto" />

          <h1 className="text-text mt-5 text-2xl font-bold">
            Project Tidak Ditemukan
          </h1>

          <p className="text-text-muted mt-2">
            Project yang kamu cari tidak tersedia.
          </p>

          <Link
            to="/projects"
            className="bg-brand hover:bg-brand-hover mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white transition-colors"
          >
            <ArrowLeft size={17} />
            Kembali ke Project
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-background min-h-screen px-6 py-16">
      <div className="mx-auto max-w-5xl">
        {/* Back Navigation */}
        <Link
          to="/projects"
          className="text-text-muted hover:text-brand mb-10 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <ArrowLeft size={18} />
          Kembali ke Semua Project
        </Link>

        {/* Project Header */}
        <header className="mb-10">
          <span className="bg-brand/10 text-brand rounded-full px-4 py-2 text-sm font-medium">
            {project.category}
          </span>

          <h1 className="text-text mt-6 text-3xl font-bold md:text-5xl">
            {project.title}
          </h1>

          <p className="text-text-muted mt-5 max-w-3xl text-lg leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Project Image */}
        <figure className="border-border bg-surface overflow-hidden rounded-2xl border">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="aspect-video w-full object-cover"
            />
          ) : (
            <div className="flex aspect-video items-center justify-center">
              <Code2 size={64} className="text-brand/50" />
            </div>
          )}
        </figure>

        {/* Project Information */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          <section className="border-border bg-surface rounded-2xl border p-6 md:col-span-2">
            <h2 className="text-text text-xl font-semibold">Tentang Project</h2>

            <p className="text-text-muted mt-4 leading-relaxed">
              {project.description}
            </p>
          </section>

          <section className="border-border bg-surface rounded-2xl border p-6">
            <h2 className="text-text text-xl font-semibold">Teknologi</h2>

            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="bg-brand/10 text-brand rounded-lg px-3 py-2 text-sm font-medium"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Project Links */}
        {(project.demoUrl || project.githubUrl) && (
          <div className="mt-8 flex flex-wrap gap-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand hover:bg-brand-hover inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white transition-colors"
              >
                Live Demo
                <ExternalLink size={17} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border text-text hover:border-brand hover:text-brand inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors"
              >
                <Code2 size={17} />
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
