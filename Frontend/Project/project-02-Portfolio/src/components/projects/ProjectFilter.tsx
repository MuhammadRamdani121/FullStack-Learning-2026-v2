import { Search } from "lucide-react";

interface ProjectFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function ProjectFilter({
  search,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
}: ProjectFilterProps) {
  return (
    <div className="mb-10 flex flex-col gap-5">
      {/* Search */}
      <div className="relative mx-auto w-full max-w-xl">
        <Search
          size={20}
          className="text-text-secondary absolute top-1/2 left-4 -translate-y-1/2"
        />

        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Cari project..."
          className="border-border bg-surface text-text-primary placeholder:text-text-secondary focus:border-brand w-full rounded-xl border py-3 pr-4 pl-12 transition-colors outline-none"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selectedCategory === category
                ? "border-brand bg-brand text-background"
                : "border-border bg-surface text-text-secondary hover:border-brand hover:text-brand"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
