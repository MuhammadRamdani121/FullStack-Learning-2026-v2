import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectFilter from "../components/projects/ProjectFilter";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = useMemo(
    () => ["Semua", ...new Set(projects.map((project) => project.category))],
    [],
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "Semua" || project.category === selectedCategory;

      const searchValue = search.toLowerCase();

      const matchesSearch =
        project.title.toLowerCase().includes(searchValue) ||
        project.description.toLowerCase().includes(searchValue) ||
        project.technologies.some((technology) =>
          technology.toLowerCase().includes(searchValue),
        );

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  return (
    <main className="bg-background min-h-screen px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Back Navigation */}
        <Link
          to="/"
          className="text-text-muted hover:text-brand mb-10 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <ArrowLeft size={18} />
          Kembali ke Home
        </Link>

        {/* Page Heading */}
        <header className="mb-12 text-center">
          <p className="text-brand mb-3 text-sm font-semibold tracking-widest uppercase">
            My Work
          </p>

          <h1 className="text-text text-3xl font-bold md:text-5xl">
            Semua Project
          </h1>

          <p className="text-text-muted mx-auto mt-4 max-w-2xl">
            Kumpulan project yang saya kerjakan selama proses belajar,
            eksplorasi teknologi, dan pengembangan kemampuan.
          </p>
        </header>

        {/* Search and Filter */}
        <ProjectFilter
          search={search}
          onSearchChange={setSearch}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Project Count */}
        <p className="text-text-muted mb-6 text-sm">
          Menampilkan{" "}
          <span className="text-text font-semibold">
            {filteredProjects.length}
          </span>{" "}
          dari {projects.length} project
        </p>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="border-border bg-surface rounded-2xl border px-6 py-16 text-center">
            <h2 className="text-text text-lg font-semibold">
              Project tidak ditemukan
            </h2>

            <p className="text-text-muted mt-2 text-sm">
              Coba gunakan kata kunci atau kategori lainnya.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
