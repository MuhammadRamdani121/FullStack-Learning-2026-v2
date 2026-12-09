import type { SkillCategory } from "../../types/skill";

interface SkillCardProps {
  category: SkillCategory;
}

export default function SkillCard({ category }: SkillCardProps) {
  return (
    <article className="border-border bg-surface hover:border-brand/50 flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1">
      <div className="bg-brand/10 text-brand mb-4 flex h-12 w-12 items-center justify-center rounded-xl">
        <span className="text-lg font-bold">
          {category.id.toString().padStart(2, "0")}
        </span>
      </div>

      <h3 className="text-lg font-semibold">{category.title}</h3>

      <p className="text-text-secondary mt-2 min-h-12 text-sm leading-relaxed">
        {category.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="border-border bg-background hover:border-brand/50 rounded-lg border px-3 py-1.5 text-sm transition-colors"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
