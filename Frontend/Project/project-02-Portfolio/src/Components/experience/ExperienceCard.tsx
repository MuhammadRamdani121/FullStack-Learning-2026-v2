import type { Experience } from "../../types/experience";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <li className="relative">
      {/* Timeline Marker */}
      <span className="border-brand bg-background absolute top-7 -left-[31px] h-3 w-3 rounded-full border-2 sm:-left-[39px]" />

      <article className="border-border bg-surface hover:border-brand/50 rounded-2xl border p-5 transition-colors sm:p-7">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p className="text-brand text-sm font-medium">
              {experience.position}
            </p>

            <h3 className="text-lg font-semibold sm:text-xl">
              {experience.company}
            </h3>
          </div>

          <span className="bg-brand/10 text-brand w-fit shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium">
            {experience.period}
          </span>
        </div>

        {/* Description */}
        <p className="text-text-secondary mt-4 text-sm leading-relaxed sm:text-base">
          {experience.description}
        </p>

        {/* Responsibilities */}
        {experience.responsibilities.length > 0 && (
          <ul className="text-text-secondary mt-4 list-inside list-disc space-y-2 text-sm">
            {experience.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        {experience.technologies && experience.technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {experience.technologies.map((technology) => (
              <span
                key={technology}
                className="bg-surface-light text-text-secondary rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                {technology}
              </span>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}
