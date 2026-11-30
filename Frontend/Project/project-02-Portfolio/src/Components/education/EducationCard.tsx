import type { Education } from "../../types/education";

interface EducationCardProps {
  education: Education;
}

export default function EducationCard({ education }: EducationCardProps) {
  return (
    <li className="relative">
      {/* Timeline marker */}
      <span className="border-brand bg-background absolute top-7 -left-[31px] h-3 w-3 rounded-full border-2 sm:-left-[39px]" />

      <article className="border-border bg-surface hover:border-brand/50 rounded-2xl border p-5 transition-colors sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p className="text-brand text-sm font-medium">{education.level}</p>

            <h3 className="text-lg font-semibold sm:text-xl">
              {education.institution}
            </h3>
          </div>

          <span className="bg-brand/10 text-brand w-fit shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium">
            {education.period}
          </span>
        </div>

        <p className="text-text-secondary mt-4 text-sm leading-relaxed sm:text-base">
          {education.description}
        </p>
      </article>
    </li>
  );
}
